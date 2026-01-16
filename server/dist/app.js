import express, {} from "express";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { router as userRouter } from "./routes/user.route.js";
import { router as dashboardRouter } from "./routes/dashboard.route.js";
import { router as fileRouter } from "./routes/file.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
// middlewares
app.use(cors({ origin: "http://localhost:3001", credentials: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/dashboard", dashboardRouter);
app.use("/api/v1/files", fileRouter);
// error middleware
app.use(errorMiddleware);
// test route
app.get("/", async (_, res) => {
    res.end("wow\n");
});
// export
export { app };
//# sourceMappingURL=app.js.map