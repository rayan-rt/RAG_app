import { Router } from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { setCohereAPIKey, setGrokAPIKey, } from "../controllers/user.controller.js";
// --
const router = Router();
router.use(isAuthenticated);
router.route("/grok-api-key").post(setGrokAPIKey);
router.route("/cohere-api-key").post(setCohereAPIKey);
export { router };
//# sourceMappingURL=dashboard.route.js.map