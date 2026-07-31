import { Router } from "express";
import { getCartItems, addToCart } from "../controllers/cart.controller";
import { requireCartId } from "../middlewares/cart-session";

const router = Router();

router.use(requireCartId);

router.get("/", getCartItems);
router.post("/items", addToCart);

export default router;
