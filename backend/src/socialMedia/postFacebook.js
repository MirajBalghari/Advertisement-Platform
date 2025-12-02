import axios from "axios";
import { envConfig } from "../configs/envConfig.js";

export const sendFacebook = async (product) => {
  try {
    const url = `https://graph.facebook.com/v24.0/${envConfig.fb_page_id}/photos`;
    return await axios.post(url, null, {
      params: {
        url: product.file,
        caption: `*${product.title}*\n\n${product.description}\n\nPrice: ${product.price} PKR`,
      },
      headers: {
        Authorization: `Bearer ${envConfig.fb_page_access_token}`,
      },
    });
  } catch (error) {
    console.log("facebook post send  error");
  }
};
