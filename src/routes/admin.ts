import { Router } from "express";
import { generateDiscount, getStats } from "../controllers/admin.controller";

const router = Router();

// In a real application, we would add an admin authentication middleware here.
// e.g., router.use(requireAdminAuth);

router.post("/generate-discount", generateDiscount);
router.get("/stats", getStats);

export default router;
