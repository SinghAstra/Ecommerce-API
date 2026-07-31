import { Request, Response, NextFunction } from "express";
import { sendError } from "../utils/response";
import { ERROR_CODES } from "../constants/error-codes";

declare global {
  namespace Express {
    interface Request {
      cartId: string;
    }
  }
}

export const requireCartId = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const cartId = req.headers["x-cart-id"] as string;

  if (!cartId) {
    sendError(
      res,
      ERROR_CODES.MISSING_CART_ID,
      "Missing x-cart-id header",
      401,
    );
    return;
  }

  req.cartId = cartId;
  next();
};
