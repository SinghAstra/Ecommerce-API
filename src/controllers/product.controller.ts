import { Request, Response } from "express";
import { sendSuccess } from "../utils/response";
import { getAllProducts } from "../services/products.service";

export const getProducts = (req: Request, res: Response) => {
  const products = getAllProducts();
  sendSuccess(res, products);
};
