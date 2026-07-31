import { Request, Response } from "express";
import { generateNthOrderDiscount } from "../services/discount.service";
import { getBusinessStats } from "../services/stats.service";
import { sendSuccess, sendError } from "../utils/response";
import { ERROR_CODES } from "../constants/error-codes";

export const generateDiscount = (req: Request, res: Response) => {
  try {
    const coupon = generateNthOrderDiscount();
    sendSuccess(
      res,
      { message: "Discount code generated successfully", coupon },
      201,
    );
  } catch (error: any) {
    sendError(res, ERROR_CODES.INVALID_INPUT, error.message, 400);
  }
};

export const getStats = (req: Request, res: Response) => {
  try {
    const stats = getBusinessStats();
    sendSuccess(res, stats);
  } catch (error: any) {
    sendError(
      res,
      ERROR_CODES.INTERNAL_ERROR,
      "Failed to calculate stats",
      500,
    );
  }
};
