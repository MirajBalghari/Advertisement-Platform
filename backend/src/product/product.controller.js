import { tryCatch } from "../utils/tryCatch.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { destoryCloudinary, uploadCloudinary } from "../configs/cloudinay.js";
import ProductModel from "./product.model.js";
import { generateDescription } from "../ai/aiGenerateDescription.js";
import { sendWhatsapp } from "../socialMedia/sendWhatsapp.js";
import { sendFacebook } from "../socialMedia/postFacebook.js";

const addProduct = tryCatch(async (req, res) => {
  const { title, category, subCategory, description, price } = req.body;
  const file = req.file?.path;

  if (!file) {
    throw new ApiError(400, "File is required");
  }
  const userId = req.userId;
  if (!userId) {
    throw new ApiError(401, "Unauthorized");
  }
  const fileUrl = await uploadCloudinary(file);
  let finalDescription = description;
  let finalhashtags = [];
  try {
    const aiData = await generateDescription(
      title,
      category,
      subCategory,
      description,
      price
    );
    if (aiData.description) {
      finalDescription = aiData.description;
      finalhashtags = aiData.hashtags || [];
    }
  } catch (error) {
    console.log("ai description generate error");
  }
  const creatProduct = await ProductModel.create({
    title,
    category,
    subCategory,
    description: finalDescription,
    hashtags: finalhashtags,
    price,
    file: fileUrl,
    userId,
  });

  try {
    await sendWhatsapp(creatProduct);
  } catch (error) {
    console.log("whatsapp send data error");
  }
  try {
    await sendFacebook(creatProduct);
  } catch (error) {
    console.log("facebook send data error");
  }
  return res
    .status(201)
    .json(new ApiResponse(201, creatProduct, "Create new product Successful"));
});

const getAllProducts = tryCatch(async (req, res) => {
  const userId = req.userId;
  if (!userId) {
    throw new ApiError(401, "Unauthorized");
  }
  const allProducts = await ProductModel.find()
    .sort({ createdAt: -1 })
    .populate("userId", "name  email");
  return res
    .status(200)
    .json(new ApiResponse(200, allProducts, "get Products Successful"));
});

const deleteProduct = tryCatch(async (req, res) => {
  const productId = req.params.productId;
  const userId = req.userId;
  if (!userId) {
  }
  const product = await ProductModel.findById(productId);
  if (!product) {
    throw new ApiError(404, "prodect not found");
  }
  const publicId = product.file.split("/").pop().split(".")[0];
  if (publicId) {
    await destoryCloudinary(publicId);
  }
  await ProductModel.findByIdAndDelete(product._id);
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Delete Product Successful"));
});

export { addProduct, getAllProducts, deleteProduct };
