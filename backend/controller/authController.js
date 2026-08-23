import bcrypt from "bcrypt";
import jwt from "jsonwebtoken ";
import { Users } from "../models/user.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({
        status: false,
        message: "Field missing",
      });
    }

    const existingUser = await Users.find({ email });

    if (existingUser) {
      res.status(409).json({
        status: false,
        message: "User Exists",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await Users.create({
      name,
      email,
      password: hashPassword,
    });
    res.status(201).json({
      status: true,
      message: "Register success",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

//////////////
/// LOGIN ////
//////////////

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({
        status: false,
        message: "email & password needed",
      });
    }
    const findUser = await Users.findOne({ email });
    if (!findUser) {
      res.status(404).json({
        status: false,
        message: "Not Found",
      });
    }
    const passwordCorrect = await bcrypt.compare(password, findUser.password);
    if (!passwordCorrect) {
      res.status(400).json({
        status: false,
        message: "Invalid password",
      });
    }
    res.status(201).json({
      status: true,
      message: "Login success",
      data: passwordCorrect,
    });
    const token = jwt.sign(
      {
        id: findUser._id,
        email: findUser.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
