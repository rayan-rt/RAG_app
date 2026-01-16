import "dotenv/config";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Worker } from "bullmq";
import * as fs from "fs/promises";
import * as path from "path";
import mongoose from "mongoose";
import { createEmbeddingModel, createVectorStore, } from "../lib/embedding_model.js";
import { connectToDB } from "../utils/db_connection.js";
import { File as FileModel } from "../models/file.model.js";
import { fileQueueName } from "../queue/file.queue.js";
// --
const fileWorker = new Worker(fileQueueName, async (job) => {
    console.log(job.data);
    const { fileId, path: filePath, filename, cohereAPIKey, userId } = job.data;
    try {
        // 1. Connect to DB (idempotent)
        if (mongoose.connection.readyState !== 1) {
            await connectToDB();
        }
        // 2. Update status to 'processing'
        await FileModel.findByIdAndUpdate(fileId, { status: "processing" });
        console.log("worker start its job!");
        const embeddings = createEmbeddingModel(cohereAPIKey);
        console.log("embeddings created");
        // Use a single collection for all users to make Indexing on Atlas easy
        if (!mongoose.connection.db) {
            throw new Error("MongoDB connection not established");
        }
        const collection = mongoose.connection.db.collection("vectors");
        const vectorStore = createVectorStore(embeddings, collection);
        console.log("vector store created");
        console.log("resolved path:", path.resolve(filePath));
        // 3. Load & Process PDF
        const fullPath = path.resolve(filePath);
        const loader = new PDFLoader(fullPath);
        const rawDocs = await loader.load();
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 500,
            chunkOverlap: 50,
        });
        const docs = await splitter.splitDocuments(rawDocs);
        console.log("File processed!");
        // 4. Ingest into Vector Store (This is where docs -> vectors happens!)
        await vectorStore?.addDocuments(docs.map((doc) => ({
            ...doc,
            metadata: {
                ...doc.metadata,
                userId,
                filename,
                fileId,
            },
        })));
        console.log("Embedded and saved to vectorDB");
        // 5. Cleanup
        await fs.unlink(fullPath);
        // 6. Update status to 'completed'
        await FileModel.findByIdAndUpdate(fileId, { status: "completed" });
        console.log(`Job ${job.id} completed for file ${filename}`);
    }
    catch (error) {
        console.log(`Job ${job.id} failed:`, error);
        // Update status to 'failed'
        if (fileId) {
            await FileModel.findByIdAndUpdate(fileId, {
                status: "failed",
            });
        }
        throw error; // Rethrow so BullMQ knows it failed
    }
}, {
    connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: parseInt(process.env.REDIS_PORT || "6379"),
    },
});
//# sourceMappingURL=file.worker.js.map