import mongoose from "mongoose";
import { envConfig } from "./envConfig.js";

export const dbConnect = async () => {
  const mongo_url = envConfig.mongodb_url;
  try {
    mongoose.connection.on("connected", () => {
      console.log("mongodb connected successful");
    });
    mongoose.connection.on("error", (error) => {
      console.log("mongodb connection error", error);
      process.exit(1);
    });
    await mongoose.connect(mongo_url);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
