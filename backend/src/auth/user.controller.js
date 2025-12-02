import { tryCatch } from "../utils/tryCatch.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import UserModel from "./user.model.js";
import { envConfig } from "../configs/envConfig.js";
import jwt from "jsonwebtoken";
import { sendVerification } from "../VerificationCode/sendverificaionCode.js";

const signUp = tryCatch(async (req, res) => {
  const { name, email, password } = req.body;
  const existUser = await UserModel.findOne({ email });
  if (existUser) {
    throw new ApiError(400, "User is already exist ");
  }

  const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
  const verifyCodeExpire = Date.now() + 60 * 60 * 1000;

  const newUser = new UserModel({
    name,
    email,
    password,
    verifyCode,
    verifyCodeExpire,
  });
  const saveuser = await newUser.save();
  const user = await UserModel.findById(saveuser?._id);
  if (!user) {
    throw new ApiError(404, "User not found ");
  }

  const token = user.generateToken();
  // sed
  const emailResponse = await sendVerification({
    email: user?.email,
    verifyCode,
  });
  if (!emailResponse.success) {
    throw new ApiError(403, emailResponse.message || "send email code error");
  }

  const option = {
    httpOnly: true,
    maxAge: 5 * 24 * 60 * 60 * 1000,
    sameSite: "Strict",
    secure: false,
  };

  return res
    .status(201)
    .cookie("token", token, option)
    .json(
      new ApiResponse(
        201,
        { token },
        "User sign-up successful and verification code send to your email"
      )
    );
});

const login = tryCatch(async (req, res) => {
  const { email, password } = req.body;
  let user = await UserModel.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError(400, "Invalid email or password");
  }
  const isPasswordMatch = await user.isPasswordCorrect(password);
  if (!isPasswordMatch) {
    throw new ApiError(400, "Invalid email or password");
  }
  if (!user.isVerified) {
    throw new ApiError(401, "Please verify your email before login");
  }

  user.password = undefined;
  const token = user.generateToken();
  const option = {
    httpOnly: true,
    maxAge: 5 * 24 * 60 * 60 * 1000,
    sameSite: "Strict",
    secure: true,
  };

  return res
    .status(200)
    .cookie("token", token, option)
    .json(new ApiResponse(200, { token, user }, "User login successful"));
});

const verificationCode = tryCatch(async (req, res) => {
  const token = req.cookies.token || req.headers["authorization"].split(" ")[1];
  // console.log(token);
  const { code } = req.body;
  if (!token) {
    throw new ApiError(401, "Unauthorized");
  }
  let decode;
  try {
    decode = jwt.verify(token, envConfig.token_secret);
  } catch (error) {
    throw new ApiError(401, "Invalid token");
  }
  const userId = decode?.userId;

  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError(404, "user not found");
  }
  if (user.isVerified) {
    throw new ApiError(402, "User is already verified");
  }
  const isValidCode = user.verifyCode?.toString() === code?.toString();
  const isExpireCode = user.verifyCodeExpire > Date.now();
  if (isValidCode && isExpireCode) {
    user.isVerified = true;
    user.verifyCode = null;
    user.verifyCodeExpire = null;
    await user.save();
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Email verified successful"));
  } else if (!isExpireCode) {
    throw new ApiError(400, "Expire verification code");
  }
  throw new ApiError(400, "Invalid verification code");
});

const userProfile = tryCatch(async (req, res) => {
  const userId = req.userId;
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, user, "user profile get successful"));
});

const logOut = tryCatch(async (req, res) => {
  const userId = req.userId;
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return res
    .status(200)
    .clearCookie("token")
    .json(new ApiResponse(200, {}, "user logout successful"));
});

export { signUp, login, verificationCode, userProfile, logOut };
