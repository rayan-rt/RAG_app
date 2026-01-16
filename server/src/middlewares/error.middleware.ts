import { type NextFunction, type Request, type Response } from "express";
import { ErrorHandler } from "../utils/err_handler.js";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  if (err instanceof ErrorHandler) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      data: err.data,
      errors: err.errors,
    });
  }

  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};
