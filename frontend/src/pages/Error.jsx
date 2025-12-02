import React from "react";
import { Link } from "react-router-dom";

function Error() {
  return (
    <div className="min-h-screen flex justify-center items-center  w-full">
      <div className="border border-red-500 p-10 text-center">
        <h1 className="text-xl font-semibold text-red-500">
          <span>404</span> Page not found
        </h1>
        <h3 className="text-xl font-semibold">
          go to{" "}
          <Link className="hover:text-blue-500 hover:cursor-pointer" to={"/"}>
            Back
          </Link>
        </h3>
      </div>
    </div>
  );
}

export default Error;
