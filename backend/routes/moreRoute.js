import { Router } from "express";
import {
  createCategory,
  getCategory,
} from "../controller/categoryController.js";
import { validToken } from "../middleWare/middleWare.js";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controller/productController.js";

export const moreRoute = Router();

moreRoute.post("/create", validToken, createCategory);
moreRoute.get("/get", getCategory);

moreRoute.post("/new", createProduct);
moreRoute.patch("/update", validToken, updateProduct);
moreRoute.delete("/delete", validToken, deleteProduct);
