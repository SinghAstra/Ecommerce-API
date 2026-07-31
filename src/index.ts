import express from "express";
import productRoutes from "./routes/products";
import cartRoutes from "./routes/cart";
import { globalErrorHandler } from "./middlewares/errorHandler";

const app = express();
app.use(express.json());

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/checkout", checkoutRoutes);

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
