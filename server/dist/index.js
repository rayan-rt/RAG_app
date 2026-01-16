import "dotenv/config";
import { app } from "./app.js";
import { connectToDB } from "./utils/db_connection.js";
import "./worker/file.worker.js";
// --
const PORT = Number(process.env.PORT) || 8000;
connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`http://localhost:${PORT}`);
    });
});
//# sourceMappingURL=index.js.map