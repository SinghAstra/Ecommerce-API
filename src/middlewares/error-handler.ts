import { Request, Response, NextFunction } from "express";
import { sendError } from "../utils/response";
import { ERROR_CODES } from "../constants/error-codes";

export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err.stack);
  sendError(res, ERROR_CODES.INTERNAL_ERROR, err.message, 500);
};
