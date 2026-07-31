import { Response } from "express";

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: { code: string; message: string } };

export const sendSuccess = <T>(res: Response, data: T, statusCode = 200) => {
  const response: ApiResponse<T> = { success: true, data };
  res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  code: string,
  message: string,
  statusCode = 400,
) => {
  const response: ApiResponse<null> = {
    success: false,
    error: { code, message },
  };
  res.status(statusCode).json(response);
};
