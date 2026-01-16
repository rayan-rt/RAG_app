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
          path: "userId",
        },
        {
          type: "filter",
          path: "fileId",
        },
      ],
    };

    console.log("Updating Search Index to use root paths (userId, fileId)...");
    try {
      await collection.updateSearchIndex(indexName, indexDefinition);
      console.log("Index update command sent.");
    } catch (e: any) {
      console.log("Update failed, status:", e.message);
      // If it doesn't exist, create it
      if (e.message.includes("not found")) {
        await collection.createSearchIndex({
          name: indexName,
          type: "vectorSearch",
          definition: indexDefinition,
        });
        console.log("Create command sent.");
      } else {
        // Fallback: Drop and recreate
        console.log("Dropping and recreating...");
        try {
          await collection.dropSearchIndex(indexName);
        } catch (err) {}
        await collection.createSearchIndex({
          name: indexName,
          type: "vectorSearch",
          definition: indexDefinition,
        });
        console.log("Re-create command sent.");
      }
    }
  } catch (error) {
    console.error("Error managing index:", error);
  } finally {
    await client.close();
  }
}

run();
