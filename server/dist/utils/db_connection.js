import { connect } from "mongoose";
import { exit } from "process";
// --
const MONGODB_URI = String(process.env.MONGODB_URI);
async function connectToDB() {
    try {
        console.log("Connecting to MongoDB...");
        const { connection } = await connect(MONGODB_URI, {
            dbName: "tempRAGdb",
        });
        console.log(`MongoDB connected: ${connection.host}`);
    }
    catch (error) {
        console.error(error);
        throw error;
        exit(1);
    }
}
export { connectToDB };
//# sourceMappingURL=db_connection.js.map