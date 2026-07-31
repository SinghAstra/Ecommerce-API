import { Request, Response } from "express";
import { getAllProducts } from "../services/products.service";
import { sendSuccess } from "../utils/response";

export const getProducts = (req: Request, res: Response) => {
  const products = getAllProducts();
  sendSuccess(res, products);
};
