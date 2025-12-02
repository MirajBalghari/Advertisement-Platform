import e from "express";
import { authToken } from "../middlewares/authToken.js";
import { uploadFile } from "../middlewares/uploadfile.js";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
} from "./product.controller.js";

const router = e.Router();

router.post("/add-product", authToken, uploadFile.single("file"), addProduct);
router.get("/get-all-products", authToken, getAllProducts);
router.delete("/delete-product/:productId", authToken, deleteProduct);

export default router;
