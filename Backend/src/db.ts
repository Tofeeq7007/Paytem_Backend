import mongoose from "mongoose";
import { MONGO_URL } from "./config";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URL);
    console.log(`MongoDB Connected`);
  }
  catch (err) {
    console.log(`DB connection Fail`);
    process.exit(1)
  }
}