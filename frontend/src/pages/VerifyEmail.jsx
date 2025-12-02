import React from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../utils/axiosConfig";
const codeSchema = yup.object().shape({
  code: yup
    .string()
    .required("Code is required")
    .min(6, "Code must be atleast 6 characters")
    .max(6, "Code must be no longer then 6 characters"),
});
function VerifyEmail() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(codeSchema) });
  const onSubmit = async (formdata) => {
    try {
      const token = sessionStorage.getItem("token-verify-email");

      const response = await api.post("/auth/verification", formdata, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success(response.data?.message || "Verfication successful");
      sessionStorage.removeItem("token-verify-email");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5FA] p-4">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-sm w-full">
        <h2 className="text-xl  font-bold text-center mb-4">
          Verify Your Email
        </h2>
        <p className="text-gray-800 text-center mb-4">
          Enter the 6-digit code sent to your email.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            maxLength="6"
            {...register("code")}
            className="w-full border border-gray-400 px-4 py-2 bg-[#F5F5FA]  rounded-lg text-center md:text-lg"
            placeholder="000000"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full bg-[#F5F5FA]  mt-3 hover:bg-[#e1e1e2] text-base shadow-sm"
          >
            {isSubmitting ? (
              <span className="flex justify-center items-center gap-2 ">
                {" "}
                <Loader2 size={18} className="animate-spin" /> Verifying...
              </span>
            ) : (
              "Verify Email"
            )}
          </button>
        </form>

        {errors?.code?.message && (
          <p className="text-center mt-4 text-sm text-red-600">
            {errors.code.message}
          </p>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
