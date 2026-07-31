import { Request, Response } from "express";
import { getCart, addItemToCart } from "../services/cart.service";
import { sendSuccess, sendError } from "../utils/response";
import { ERROR_CODES } from "../constants/error-codes";

export const getCartItems = (req: Request, res: Response) => {
  const items = getCart(req.cartId);
  sendSuccess(res, { cartId: req.cartId, items });
};

export const addToCart = (req: Request, res: Response) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || typeof quantity !== "number") {
      sendError(
        res,
        ERROR_CODES.INVALID_INPUT,
        "Requires productId and numeric quantity",
      );
      return;
    }

    const updatedCart = addItemToCart(req.cartId, productId, quantity);
    sendSuccess(res, {
      message: "Item added successfully",
      items: updatedCart,
    });
  } catch (error: any) {
    sendError(res, ERROR_CODES.INVALID_INPUT, error.message);
  }
};
