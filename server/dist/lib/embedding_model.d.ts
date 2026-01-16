import { CohereEmbeddings } from "@langchain/cohere";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
declare function createEmbeddingModel(apiKey: string, model?: string): CohereEmbeddings;
declare function createVectorStore(embeddings: CohereEmbeddings, collection: any): MongoDBAtlasVectorSearch;
export { createEmbeddingModel, createVectorStore };
//# sourceMappingURL=embedding_model.d.ts.map