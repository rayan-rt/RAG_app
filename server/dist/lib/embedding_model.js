import { CohereEmbeddings } from "@langchain/cohere";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
function createEmbeddingModel(apiKey, model = "embed-english-v3.0") {
    return new CohereEmbeddings({
        apiKey,
        model, // 1024 dims
    });
}
function createVectorStore(embeddings, collection) {
    const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
        collection,
        indexName: "vector_index",
        textKey: "text",
        embeddingKey: "embedding",
    });
    return vectorStore;
}
export { createEmbeddingModel, createVectorStore };
//# sourceMappingURL=embedding_model.js.map