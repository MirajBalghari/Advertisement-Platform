import { Tag, Layers } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="lg:max-w-xl md:max-w-sm w-full  bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 flex flex-col md:flex-row gap-5 border border-gray-100">
      <div className="md:w-1/2  w-full overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center">
        <img
          src={product.file}
          alt={`${product.title}-image`}
          className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
        />
      </div>

      <div className="md:w-1/2   w-full flex flex-col flex-1">
        <h2 className="text-xl font-semibold text-gray-800">{product.title}</h2>

        <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
          <span className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            <Tag size={14} />
            {product.category}
          </span>

          <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full">
            <Layers size={14} />
            {product.subCategory}
          </span>
        </div>

        <p className="text-gray-600 text-sm mt-3 line-clamp-3">
          {product.description}
        </p>

        <p className="md:text-md lg:text-lg font-bold text-blue-600 lg:mt-3 md:mt-2 mt-1">
          Rs. {product.price?.toLocaleString()} PKR
        </p>

        <div className="mt-auto flex justify-end">
          <button className="btn bg-[#F0F4F8] hover:bg-[#e3e4e6]  font-medium ">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
