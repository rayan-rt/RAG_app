import { type NextFunction, type Request, type Response } from "express";
import { ErrorHandler } from "../utils/err_handler.js";
import { ResponseHandler } from "../utils/res_handler.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const signup = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { name, email, password } = req.body;
  const isExists = await User.findOne({ email });
  if (isExists) {
    return next(new ErrorHandler("User already exists", 400));
  }

  const user = await User.create({ name, email, password });

  const accessToken = user.getAccessToken();

  user.accessToken = accessToken;

  await user.save({ validateBeforeSave: false });

  let cookieOptions = { httpOnly: true, secure: true };

  return res
    .cookie("accessToken", accessToken, cookieOptions)
    .status(201)
    .json(new ResponseHandler("User signed up", 201, user));
});

const signin = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new ErrorHandler("No user found", 404));
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);
  if (!isPasswordCorrect) {
    return next(new ErrorHandler("Incorrect password", 400));
  }

  const accessToken = user.getAccessToken();
  user.accessToken = accessToken;
  await user.save({ validateBeforeSave: false });

  let cookieOptions = { httpOnly: true, secure: true };

  return res
    .cookie("accessToken", accessToken, cookieOptions)
    .status(200)
    .json(new ResponseHandler("User signed in", 200, user));
});

const signout = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  res.clearCookie("accessToken");
  return res.status(200).json(new ResponseHandler("User signed out", 200));
});

const getAllUsers = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const users = await User.find({ select: { password: false } });

  return res
    .status(!users || users.length === 0 ? 404 : 200)
    .json(
      new ResponseHandler(
        !users || users.length === 0 ? "No users found" : "Users fetched",
        !users || users.length === 0 ? 404 : 200,
        users
      )
    );
});

const getUser = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) {
    return next(new ErrorHandler("No user found", 404));
  }
  return res.status(200).json(new ResponseHandler("User fetched", 200, user));
});

const getCurrentUser = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  return res
    .status(200)
    .json(new ResponseHandler("Current user fetched", 200, (req as any).user));
});

const updateUser = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { id } = req.params;
  const { name } = req.body;
  const isExists = await User.findById(id);
  if (!isExists) {
    return next(new ErrorHandler("No user found", 404));
  }
  const user = await User.findByIdAndUpdate(id, { name }, { new: true });
  return res.status(200).json(new ResponseHandler("User updated", 200, user));
});

const deleteUser = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { id } = req.params;
  const isExists = await User.findById(id);
  if (!isExists) {
    return next(new ErrorHandler("No user found", 404));
  }

  await User.findByIdAndDelete(id);
  return res.status(200).json(new ResponseHandler("User deleted", 200));
});

const setGrokAPIKey = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { _id: userId } = (req as any).user;
  const { grokAPIKey } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    return next(new ErrorHandler("No user found", 404));
  }

  user.grokAPIKey = grokAPIKey;
  await user.save();

  return res.status(200).json(new ResponseHandler("Grok API Key set", 200));
});

const setCohereAPIKey = asyncHandler(async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { _id: userId } = (req as any).user;
  const { cohereAPIKey } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    return next(new ErrorHandler("No user found", 404));
  }

  user.cohereAPIKey = cohereAPIKey;
  await user.save();

  return res.status(200).json(new ResponseHandler("Cohere API Key set", 200));
});

// export
export {
  signup,
  signin,
  signout,
  getAllUsers,
  getUser,
  getCurrentUser,
  updateUser,
  deleteUser,
  setGrokAPIKey,
  setCohereAPIKey,
};
