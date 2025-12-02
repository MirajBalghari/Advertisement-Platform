import "dotenv/config";

export const envConfig = {
  port: process.env.PORT || 8005,
  frontend_url: process.env.FRONTEND_URL,
  mongodb_url: process.env.MONGODB_URL,
  token_secret: process.env.TOKEN_SECRET,
  token_expire: process.env.TOKEN_EXPIRE,
  resend_api_key: process.env.RESEND_API_KEY,
  google_client_id: process.env.GOOGLE_CLIENT_ID,
  google_client_secret: process.env.GOOGLE_CLIENT_SECRET,
  backend_url: process.env.BACKEND_URL,
  cloud_name: process.env.CLOUD_NAME,
  cloud_key: process.env.CLOUD_KEY,
  cloud_secret: process.env.CLOUD_SECRET,
  openai_api_key: process.env.OPENAI_API_KEY,
  whatsapp_access_token: process.env.WHATSAPP_ACCESS_TOKEN,
  whatsapp_phone_no_id: process.env.WHATSAPP_PHONE_NO_ID,
  whatsapp_send_no: process.env.WHATSAPP_SEND_NO,
  fb_page_access_token: process.env.FB_PAGE_ACCESS_TOKEN,
  fb_page_id: process.env.FB_PAGE_ID,
  sender: process.env.SENDER,
  receiver: process.env.RECEIVER,
};
