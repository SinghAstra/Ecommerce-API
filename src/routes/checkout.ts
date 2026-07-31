import { Router } from "express";
import { checkout } from "../controllers/checkout.controller";
import { requireCartId } from "../middlewares/cart-session";

const router = Router();

router.use(requireCartId);

router.post("/", checkout);

export default router;
