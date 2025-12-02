import { Resend } from "resend";
import { envConfig } from "./envConfig.js";

export const resend = new Resend(envConfig.resend_api_key);
