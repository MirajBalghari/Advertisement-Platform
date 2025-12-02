import { ApiError } from "../utils/apiError.js";
import { VERIFICATION_EMAIL } from "./emailtemplate.js";
import { resend } from "../configs/resend.js";
import { envConfig } from "../configs/envConfig.js";

export async function sendVerification({ email, verifyCode }) {
  try {
    const { error } = await resend.emails.send({
      from: envConfig.sender,
      to: envConfig.receiver,
      subject: "Verification your email",
      html: VERIFICATION_EMAIL(verifyCode),
    });

    if (error) {
      console.log(error);
      throw new ApiError(400, "fail send verification code", error);
    }
    return { success: true, message: "send verification code successful" };
  } catch (error) {
    console.log("send email error", error);
    throw new ApiError(400, "fail send verification code", error);
  }
}
