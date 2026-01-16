import { Router } from "express";
import { signup, signin, signout, getUser, updateUser, deleteUser, getCurrentUser, } from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
// --
const router = Router();
router.route("/current-user").get(isAuthenticated, getCurrentUser);
router.route("/signout").get(isAuthenticated, signout);
router.route("/signup").post(signup);
router.route("/signin").post(signin);
router
    .route("/:id")
    .get(isAuthenticated, getUser)
    .patch(isAuthenticated, updateUser)
    .delete(isAuthenticated, deleteUser);
export { router };
//# sourceMappingURL=user.route.js.map