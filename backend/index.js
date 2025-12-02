import express from "express";
import { envConfig } from "./src/configs/envConfig.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { dbConnect } from "./src/configs/dbConnect.js";
import googleAuthRouter from "./src/auth/userwithGoogle.route.js";
import userRouter from "./src/auth/user.route.js";
import productRouter from "./src/product/product.route.js";
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: envConfig.frontend_url, credentials: true }));

const port = envConfig.port;

app.use("/auth", googleAuthRouter);
app.use("/api/auth", userRouter);
app.use("/api/product", productRouter);

app.listen(port, () => {
  dbConnect();
  console.log(`server is runing on port :${port}`);
});
