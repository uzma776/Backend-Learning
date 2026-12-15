/** @format */

import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../Controller/productsController.js";
import { isAuthenticatedUser,isAdmin } from "../utils/userAuth.js";

const productRouter = express.Router();
productRouter.post("/create-product",isAuthenticatedUser,isAdmin("admin"), createProduct);
productRouter.get("/get-all-products", getAllProducts);
productRouter.get("/product-detail/:id", getProductById);
productRouter.patch("/update-product/:id",isAuthenticatedUser,isAdmin("admin"), updateProduct);
productRouter.delete("/delete-product/:id",isAuthenticatedUser,isAdmin("admin"), deleteProduct);

export default productRouter;
