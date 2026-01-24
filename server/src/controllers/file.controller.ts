import { type NextFunction, type Request, type Response } from "express";
import { ErrorHandler } from "../utils/err_handler.js";
import { ResponseHandler } from "../utils/res_handler.js";
import { fileQueue } from "../queue/file.queue.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import { File, type IFile } from "../models/file.model.js";
import {
  createEmbeddingModel,
  createVectorStore,
} from "../lib/embedding_model.js";
import { createLanguageModel } from "../lib/language_model.js";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";

const getUserFiles = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const userId = req.user?._id;

  if (!userId) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const files = await File.find({ userId }).sort({ createdAt: -1 });

  return res.status(200).json(
    new ResponseHandler("User files fetched successfully", 200, {
      files,
    }),
  );
});

const uploadFile = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.file) {
    return next(new ErrorHandler("No file uploaded", 400));
  }

  // Create File Document first
  const fileDoc: IFile = await File.create({
    filename: req.file.filename,
    originalname: req.file.originalname,
    path: req.file.path,
    size: req.file.size,
    userId: req.user?._id as ObjectId,
    status: "pending",
  });

  // Add to Queue for processing
  await fileQueue.add("file-upload", {
    fileId: fileDoc._id,
    path: req.file.path,
    filename: req.file.filename,
    originalname: req.file.originalname,
    userId: req.user?._id as ObjectId,
    cohereAPIKey: process.env.COHERE_API_KEY,
  });

  return res.status(200).json(
    new ResponseHandler("File uploaded successfully, processing started", 200, {
      file: fileDoc,
    }),
  );
});

const deleteFile = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { _id: userId } = (req as any).user;
  const { fileId } = req.params;

  const file = await File.findOne({ _id: new ObjectId(fileId), userId });
  if (!file) {
    return next(
      new ErrorHandler("File not found or you are unauthorized!", 404),
    );
  }

  // Use single global collection for vectors
  if (!mongoose.connection.db) {
    throw new Error("MongoDB connection not established");
  }
  const collection = mongoose.connection.db.collection("vectors");

  // DEL associated vectors
  const vectorDeletion = await collection.deleteMany({
    fileId: file._id,
    userId: file.userId,
  });

  if (!vectorDeletion.acknowledged) {
    return next(
      new ErrorHandler(
        "Failed to delete associated vectors. Operation not acknowledged.",
        500,
      ),
    );
  }

  console.log(
    `Deleted ${vectorDeletion.deletedCount} vectors for file ${file._id}`,
  );

  // DEL file document
  await file.deleteOne();

  return res.status(200).json(
    new ResponseHandler(
      "File and associated vectors deleted successfully",
      200,
      {
        fileId: file._id,
        vectorsDeleted: vectorDeletion.deletedCount,
      },
    ),
  );
});

const chatWithFile = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const user = await User.findById(req.user?._id);
  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  const { userQuery, messagesHistory, fileId } = req.body;

  const file = await File.findById(fileId);
  if (!file) {
    return next(new ErrorHandler("File not found", 404));
  }

  // Use single global collection
  if (!mongoose.connection.db) {
    throw new Error("MongoDB connection not established");
  }
  const collection = mongoose.connection.db.collection("vectors");

  const embeddings = createEmbeddingModel(String(process.env.COHERE_API_KEY));
  const vectorStore = createVectorStore(embeddings, collection);
  const llm = createLanguageModel(String(process.env.GROQ_API_KEY));

  let finalQuery = userQuery;

  // 1. Refine Query if History Exists
  if (messagesHistory && messagesHistory.length > 0) {
    const historyText = messagesHistory
      .map((msg: any) => `${msg.role}: ${msg.content}`)
      .join("\n");

    const REFINE_PROMPT = `
    Given the following conversation and a follow up question, rephrase the follow up question to be a standalone question. Don not answer this!
    
    Chat History:
    ${historyText}
    
    Follow Up Input: ${userQuery}
    
    Standalone question:`;

    const refinedResponse = await llm.invoke([
      { role: "user", content: REFINE_PROMPT },
    ]);

    finalQuery = refinedResponse.content;
    // console.log("Refined Query:", finalQuery);
  }

  // 2. Retrieve Context with (Refined) Query
  try {
    const ret = vectorStore?.asRetriever({
      k: 2,
      filter: {
        preFilter: {
          userId: { $eq: user._id },
          fileId: { $eq: file._id },
        },
      },
    });

    // console.log("Retriever created, invoking with query:", finalQuery);
    const context = await ret.invoke(finalQuery);
    // console.log("Context retrieved, docs count:", context.length);

    // 3. Generate Final Answer
    const SYSTEM_PROMPT = `
    You are a helpful AI Assistant. Answer the user query based ONLY on the available context from their uploaded documents.
    If the answer is not in the context, say you don't know.
    
    Context:
    ${JSON.stringify(context)}
    `;

    const chatResult = await llm.invoke([
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: finalQuery },
      ...messagesHistory,
    ]);

    // console.log("Chat Result:", chatResult.content);

    return res
      .status(200)
      .json(new ResponseHandler("Chat response", 200, chatResult));
  } catch (error) {
    console.error("Error during RAG process:", error);
    return next(new ErrorHandler("Error processing chat request", 500));
  }
});

export { uploadFile, deleteFile, chatWithFile, getUserFiles };
