import { envConfig } from "../configs/envConfig.js";
import { ApiError } from "../utils/apiError.js";
import { tryCatch } from "../utils/tryCatch.js";
import jwt from "jsonwebtoken";

export const authToken = tryCatch(async (req, res, next) => {
  const token = req.cookies.token || req.headers["authorization"].split(" ")[1];
  if (!token) {
    throw new ApiError(401, "Unauthorized");
  }
  let decode;
  try {
    decode = jwt.verify(token, envConfig.token_secret);
  } catch (error) {
    throw new ApiError(401, "Invalid token or Expired token");
  }
  if (!decode) {
    throw new ApiError(402, "Invalid token");
  }
  req.userId = decode.userId;
  next();
});
