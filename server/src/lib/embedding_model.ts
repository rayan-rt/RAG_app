import { CohereEmbeddings } from "@langchain/cohere";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

function createEmbeddingModel(
  apiKey: string,
  model: string = "embed-english-v3.0"
) {
  return new CohereEmbeddings({
    apiKey,
    model, // 1024 dims
  });
}

function createVectorStore(embeddings: CohereEmbeddings, collection: any) {
  const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
    collection,
    indexName: "vector_index",
    textKey: "text",
    embeddingKey: "embedding",
  });
  return vectorStore;
}

export { createEmbeddingModel, createVectorStore };
