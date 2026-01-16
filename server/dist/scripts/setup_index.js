import "dotenv/config";
import { MongoClient } from "mongodb";
async function run() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        console.error("MONGODB_URI not set");
        process.exit(1);
    }
    const client = new MongoClient(uri);
    try {
        await client.connect();
        console.log("Connected to MongoDB");
        const db = client.db("tempRAGdb");
        const collection = db.collection("vectors");
        const indexName = "vector_index";
        const indexDefinition = {
            fields: [
                {
                    type: "vector",
                    path: "embedding",
                    numDimensions: 1024,
                    similarity: "cosine",
                },
                {
                    type: "filter",
                    path: "metadata.userId",
                },
                {
                    type: "filter",
                    path: "metadata.filename",
                },
            ],
        };
        console.log("Updating Search Index...");
        try {
            await collection.updateSearchIndex(indexName, indexDefinition);
            console.log("Index update command sent.");
        }
        catch (e) {
            console.log("Update failed, trying drop and create...", e.message);
            await collection.dropSearchIndex(indexName);
            console.log("Dropped index, creating new one...");
            // Wait a bit? No, Atlas handles it async.
            await collection.createSearchIndex({
                name: indexName,
                type: "vectorSearch",
                definition: indexDefinition,
            });
            console.log("Create command sent.");
        }
    }
    catch (error) {
        console.error("Error managing index:", error);
    }
    finally {
        await client.close();
    }
}
run();
//# sourceMappingURL=setup_index.js.map