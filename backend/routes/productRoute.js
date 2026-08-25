import { Router } from "express";

import {
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controller/productController.js";

import { validToken } from "../middleWare/middleWare.js";

export const productRoute = Router();

productRoute.post("/new", validToken, createProduct);

productRoute.patch("/update", validToken, updateProduct);

productRoute.delete("/delete", validToken, deleteProduct);
