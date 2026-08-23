import { Router } from "express";
import { createCategory } from "../controller/categoryController.js";
import { validToken } from "../middleWare/middleWare.js";
export const moreRoute = Router;
moreRoute.post("/create", validToken, createCategory);
