import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { authRouter } from "./routes/authRoute.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/auth", authRouter);

const mongoConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongo DB is connected");
  } catch (error) {
    console.log(error.message);
  }
};

mongoConnect();
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
