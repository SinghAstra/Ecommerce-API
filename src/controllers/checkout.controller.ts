import { Request, Response } from "express";
import { processCheckout } from "../services/checkout.service";
import { sendSuccess, sendError } from "../utils/response";
import { ERROR_CODES } from "../constants/error-codes";

export const checkout = (req: Request, res: Response) => {
  try {
    const { discountCode } = req.body;
    const order = processCheckout(req.cartId, discountCode);

    sendSuccess(res, { message: "Order placed successfully", order }, 201);
  } catch (error: any) {
    sendError(res, ERROR_CODES.INVALID_INPUT, error.message);
  }
};
