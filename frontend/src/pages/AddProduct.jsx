import React, { useState } from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { api } from "../utils/axiosConfig";
import { useNavigate } from "react-router-dom";
import { useCustomHook } from "../contexts/ContextApi";
import { Loader2 } from "lucide-react";
const feedSchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .required("Price is required"),
  category: yup
    .string()
    .required("Category is required")
    .oneOf(["Electronics", "Clothing", "Books"], "Invalid Category"),
  subCategory: yup.string().required("Subcategory is required"),
  description: yup
    .string()
    .required("Description is required")
    .min(20, "Description must be at least 20 characters"),
});

function AddProduct() {
  const { setProduct } = useCustomHook();
  const categories = ["Electronics", "Clothing", "Books"];
  const subCategories = {
    Electronics: ["Mobile", "Laptop", "Camera"],
    Clothing: ["Men", "Women", "Kids"],
    Books: ["Comedy", "Novel", "Islamic"],
  };

  const [selectedCategory, setSelectedCategory] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(feedSchema),
  });
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);
  const handlefile = (e) => {
    const selectfile = e.target.files[0];
    setFile(selectfile);

    if (selectfile) {
      const imageUrl = URL.createObjectURL(selectfile);
      setImage(imageUrl);
    }
  };
  const navigate = useNavigate();
  const onSubmit = async (formData) => {
    if (!file) {
      toast.error("file is required");
      return;
    }
    const formdata = new FormData();
    formdata.append("title", formData.title);
    formdata.append("price", formData.price);
    formdata.append("category", formData.category);
    formdata.append("subCategory", formData.subCategory);
    formdata.append("description", formData.description);
    formdata.append("file", file);

    try {
      const response = await api.post("/product/add-product", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(response.data?.data?.message || "successful add");
      setProduct(response.data?.data?.creatProduct);
      navigate("/dashboard");
      console.log(response);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Add feed error");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5FA] p-6 mt-15">
      <h1 className="md:text-3xl text-xl font-bold mb-6 text-center">
        Add Feed
      </h1>
      <p className="md:text-xl text-center">
        Create ads with title, description, pricing, and media uploads.Generate
        AI-powered descriptions & hashtags.Share your ad directly to WhatsApp or
        Facebook.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="shadow-lg rounded-lg md:w-[80%] w-full bg-white p-5 my-5 mx-auto space-y-5 md:space-y-10"
      >
        <div className="flex md:flex-row flex-col gap-2 ">
          <div className="md:w-1/2 w-full">
            <label className="md:font-semibold">Title</label>
            <input
              type="text"
              {...register("title")}
              className="p-2 mt-2   bg-[#F5F5FA]  rounded w-full text-base "
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title.message}</p>
            )}
          </div>
          <div className="md:w-1/2 w-full ">
            <label className="md:font-semibold">Price</label>
            <input
              type="number"
              {...register("price")}
              className="p-2 mt-2   bg-[#F5F5FA] rounded w-full text-base "
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
        </div>
        <div className="flex md:flex-row flex-col gap-2 ">
          <div className="md:w-1/2 w-full">
            <label className="md:font-semibold">Category</label>
            <select
              {...register("category")}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="p-2 mt-2   bg-[#F5F5FA] rounded w-full text-base "
            >
              <option value="">Select Category</option>
              {categories.map((categorie, index) => (
                <option key={index} value={categorie}>
                  {categorie}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>
          <div className="md:w-1/2 w-full">
            <label className="md:font-semibold">Sub-Category</label>
            <select
              {...register("subCategory")}
              className="p-2 mt-2   bg-[#F5F5FA] rounded w-full text-base"
              disabled={!selectedCategory}
            >
              <option value="">Select Sub-Category</option>
              {selectedCategory &&
                subCategories[selectedCategory].map((sub, ind) => (
                  <option key={ind} value={sub}>
                    {sub}
                  </option>
                ))}
            </select>
            {errors.subCategory && (
              <p className="text-red-500 text-sm">
                {errors.subCategory.message}
              </p>
            )}
          </div>
        </div>

        <div className="md:w-1/2 w-full">
          <label className="md:font-semibold">Description</label>
          <textarea
            {...register("description")}
            className="p-2 mt-2  bg-[#F5F5FA] rounded w-full text-base "
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <div className="md:w-1/2 w-full">
          {image && (
            <img
              src={image}
              className="w-20 h-20 md:w-50 md:h-30  mb-2"
              alt="upload image"
            />
          )}

          <div className=" ">
            <label className=" md:font-semibold">Media Upload</label>
            <input
              onChange={handlefile}
              name="file"
              type="file"
              accept="image/*,video/*"
              className="p-2 mt-2    bg-[#F5F5FA] rounded w-full text-base"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn bg-[#F5F5FA] mt-3 hover:bg-[#e1e1e2] text-base cursor-pointer shadow-sm "
        >
          {isSubmitting ? (
            <span className="flex justify-center items-center gap-2">
              {" "}
              <Loader2 size={18} className="animate-spin" />
              Please wait{" "}
            </span>
          ) : (
            "Add Product"
          )}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
