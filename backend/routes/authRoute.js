import { Router } from "express";
import { login, register } from "../controller/authController.js";

export const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/login",register)