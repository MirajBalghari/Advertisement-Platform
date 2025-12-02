import { v2 as cloudinary } from "cloudinary";
import { envConfig } from "./envConfig.js";
import { ApiError } from "../utils/apiError.js";
import fs from "fs";

cloudinary.config({
  cloud_name: envConfig.cloud_name,
  api_key: envConfig.cloud_key,
  api_secret: envConfig.cloud_secret,
});

const uploadCloudinary = async (file) => {
  if (!file) return;
  try {
    const response = await cloudinary.uploader.upload(file, {
      resource_type: "auto",
      chunk_size: 6000000,
    });
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
    }
    return response.secure_url;
  } catch (error) {
    console.log(error);
    fs.unlinkSync(file);
    throw new ApiError(500, "upload file error");
  }
};

const destoryCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.log(error);
    throw new ApiError(500, "delete file error");
  }
};

export { uploadCloudinary, destoryCloudinary };
