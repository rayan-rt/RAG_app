import { Router } from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import {
  chatWithFile,
  deleteFile,
  getUserFiles,
  uploadFile,
} from "../controllers/file.controller.js";

const router: Router = Router();

router.use(isAuthenticated);

router.route("/upload").post(upload.single("file"), uploadFile);
router.route("/").get(getUserFiles);
router.route("/chat").post(chatWithFile);

router.route("/:fileId").delete(deleteFile);

export { router };
