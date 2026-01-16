import "dotenv/config";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Worker } from "bullmq";
import * as fs from "fs/promises";
import * as path from "path";
import mongoose from "mongoose";
import {
  createEmbeddingModel,
  createVectorStore,
} from "../lib/embedding_model.js";
import { connectToDB } from "../utils/db_connection.js";
import { File as FileModel } from "../models/file.model.js";
import { fileQueueName } from "../queue/file.queue.js";
import { ObjectId } from "mongodb";
// --

const fileWorker = new Worker(
  fileQueueName,
  async (job) => {
    // console.log(job.data);

    const { fileId, path: filePath, filename, cohereAPIKey, userId } = job.data;

    try {
      // 1. Connect to DB (idempotent)
      if (mongoose.connection.readyState !== 1) {
        await connectToDB();
      }

      // 2. Update status to 'processing'
      await FileModel.findByIdAndUpdate(
        fileId,
        { status: "processing" },
        { new: true }
      );

      const embeddings = createEmbeddingModel(cohereAPIKey);

      // Use a single collection for all users to make Indexing on Atlas easy
      if (!mongoose.connection.db) {
        throw new Error("MongoDB connection not established");
      }
      const collection = mongoose.connection.db.collection("vectors");

      const vectorStore = createVectorStore(embeddings, collection);

      // 3. Load & Process PDF
      const fullPath = path.resolve(filePath);
      const loader = new PDFLoader(fullPath);
      const rawDocs = await loader.load();

      const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 50,
      });
      const docs = await splitter.splitDocuments(rawDocs);

      // 4. Ingest data into Vector Store (This is where docs -> vectors happens!)
      await vectorStore?.addDocuments(
        docs.map((doc) => ({
          ...doc,
          metadata: {
            ...doc.metadata,
            userId: new ObjectId(userId),
            fileId: new ObjectId(fileId),
          },
        }))
      );

      // 5. Cleanup
      await fs.unlink(fullPath);

      // 6. Update status to 'completed'
      await FileModel.findByIdAndUpdate(fileId, { status: "completed" });
      console.log(`Job ${job.id} completed for file ${filename}`);
    } catch (error: any) {
      console.log(`Job ${job.id} failed:`, error);

      // Update status to 'failed'
      if (fileId) {
        await FileModel.findByIdAndUpdate(fileId, {
          status: "failed",
        });
      }
      throw error;
    }
  },
  {
    connection: {
      host: process.env.REDIS_HOST || "localhost",
      port: parseInt(process.env.REDIS_PORT || "6379"),
    },
  }
);
