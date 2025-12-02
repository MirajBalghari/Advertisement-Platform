import OpenAI from "openai";
import { envConfig } from "./envConfig.js";

export const openai = new OpenAI({
  apiKey: envConfig.openai_api_key,
});
