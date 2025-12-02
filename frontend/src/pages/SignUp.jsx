import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { api, backend_url } from "../utils/axiosConfig";
import toast from "react-hot-toast";

const userSchema = yup.object().shape({
  name: yup
    .string()
    .required("Name must be required")
    .min(3, "Name must be 3 characters"),
  email: yup.string().required("Email must be required").email("Invalid email"),
  password: yup
    .string()
    .required("password must be required")
    .min(6, "password must be atleast 6 characters"),
});

function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(userSchema),
  });

  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const onSubmit = async (formData) => {
    try {
      const response = await api.post("/auth/sign-up", formData);
      toast.success(response.data.message || "SignUp successful");
      sessionStorage.setItem("token-verify-email", response?.data?.data?.token);
      navigate("/verification");
    } catch (error) {
      toast.error(error?.response?.data?.message || "SignUp error");
    }
  };

  const handleGoogleLogin = () => {
    window.open(`${backend_url}/auth/google/callback`, "_self");
  };
  return (
    <div className="min-h-screen flex items-center justify-center  bg-[#F5F5FA] p-4 ">
      <div className="p-5 max-w-sm w-full shadow-lg rounded-xl  bg-white  md:mt-18">
        <h1 className="w-full  text-2xl  font-bold text-center py-2 ">
          User SignUp
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col md:gap-5 gap-2"
        >
          <div className="md:text-xl  ">
            <label htmlFor="name">Name</label>
            <input
              {...register("name")}
              name="name"
              className="p-2 mt-2 bg-[#F5F5FA]  rounded w-full md:text-lg placeholder:text-base "
              type="text"
              placeholder="Name"
            />
            {errors?.name?.message && (
              <p className="text-sm text-red-500">{errors?.name?.message}</p>
            )}
          </div>
          <div className="md:text-xl ">
            <label htmlFor="email">Email</label>
            <input
              {...register("email")}
              name="email"
              className="p-2 mt-2  bg-[#F5F5FA]  rounded w-full md:text-lg placeholder:text-base "
              type="email"
              placeholder="Forexample@gmail.com"
            />
            {errors?.email?.message && (
              <p className="text-sm text-red-500">{errors?.email.message}</p>
            )}
          </div>
          <div className="md:text-xl  relative">
            <label htmlFor="password">Password</label>
            <input
              {...register("password")}
              name="password"
              className="p-2 mt-2 bg-[#F5F5FA]  rounded  w-full md:text-lg placeholder:text-base "
              type={show ? "text" : "password"}
              placeholder="******"
            />
            <span
              onClick={() => setShow(!show)}
              className="absolute md:top-12 top-11 right-4 cursor-pointer hover:text-blue-500"
            >
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
            {errors?.password?.message && (
              <p className="text-sm text-red-500">{errors?.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn bg-[#F5F5FA] mt-3 text-base hover:bg-[#e1e1e2] shadow-sm cursor-pointer"
          >
            {isSubmitting ? (
              <span className="flex justify-center items-center gap-2 ">
                {" "}
                <Loader2 size={18} className="animate-spin" />
                Please wait{" "}
              </span>
            ) : (
              "Sign up"
            )}
          </button>

          <p className="text-center ">
            Already have an account ?{" "}
            <Link className="text-blue-500" to={"/login"}>
              Login
            </Link>
          </p>
        </form>
        <div className="flex items-center my-2 ">
          <hr className=" flex-3 border-gray-300" />
          <span className="mx-2 text-sm text-gray-700 -mt-1 ">or</span>
          <hr className=" flex-3 border-gray-300" />
        </div>
        <button
          onClick={handleGoogleLogin}
          className="btn w-full cursor-pointer shadow-sm text-base   bg-[#F5F5FA]  hover:bg-[#e1e1e2] "
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-4 h-4 "
          />
          Sign up with Google
        </button>
      </div>
    </div>
  );
}

export default SignUp;
