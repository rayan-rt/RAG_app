import {} from "express";
import { ErrorHandler } from "../utils/err_handler.js";
import jsonwebtoken from "jsonwebtoken";
import { User } from "../models/user.model.js";
async function isAuthenticated(req, res, next) {
    let accessToken = req.cookies?.accessToken ||
        req.header("Authorization")?.replace("Bearer ", "");
    if (!accessToken) {
        // return next(new ErrorHandler("Unauthorized Request", 401));
        return res.status(401).json({ message: "Unauthorized Request" });
    }
    let payload = jsonwebtoken.verify(accessToken, process.env.ACCESS_JWT_SECRET || "secret");
    let signedInUser = await User.findById(payload._id).select("-password -accessToken");
    if (!signedInUser) {
        return next(new ErrorHandler("Unauthorized Request", 401));
    }
    req.user = signedInUser;
    next();
}
// export
export { isAuthenticated };
//# sourceMappingURL=auth.middleware.js.map