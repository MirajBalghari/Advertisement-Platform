import React, { useEffect } from "react";
import { useCustomHook } from "../contexts/ContextApi";
import background from "../../public/background.jpg";
import ProductCard from "../components/ProductCard";
import { api } from "../utils/axiosConfig";

function Dashboard() {
  const { user, setProduct, products } = useCustomHook();

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const response = await api.get("/product/get-all-products");
        setProduct(response.data?.data);
      } catch (error) {
        console.log(error);
      }
    };
    getAllProducts();
  }, [setProduct]);
  return (
    <div className="min-h-screen bg-[#F5F5FA] w-full pb-10">
      <div className="relative w-full h-full overflow-hidden ">
        <img
          src={background}
          alt="banner"
          className=" w-full lg:-mt-70 md:-mt-30 mt-3 h-full object-cover "
        />

        <div className="absolute lg:top-60 lg:left-25 md:40 md:left-10 top-20 left-5  text-gray-700 z-10 w-[80%] md:w-[60%]">
          <h1 className="text-xl md:text-5xl font-bold md:font-extrabold drop-shadow-lg">
            Welcome, {user?.name || "Guest"} 👋
          </h1>

          <p className="md:my-3 my-2 md:text-lg -space-y-5 text-xs md:font-medium drop-shadow-md">
            Explore the latest advertisements, browse categories, and manage
            your own posts — everything in one simple dashboard.
          </p>

          <button className="px-4 py-2 rounded-md bg-[#b2b2b4] text-xs md:text-base  hover:bg-[#e1e1e2] text-gray-700 shadow-md">
            Explore Now
          </button>
        </div>
      </div>

      <div className="mt-10 px-5">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          All Products
        </h1>

        <div className="flex flex-wrap gap-10 mt-8 justify-center">
          {products?.length > 0 ? (
            products.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))
          ) : (
            <p className="text-center text-gray-500 text-lg">
              No products found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
