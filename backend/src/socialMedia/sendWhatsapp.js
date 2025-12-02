import axios from "axios";
import { envConfig } from "../configs/envConfig.js";

export const sendWhatsapp = async (product) => {
  try {
    const url = `https://graph.facebook.com/v22.0/${envConfig.whatsapp_phone_no_id}/messages`;

    const payload = {
      messaging_product: "whatsapp",
      to: envConfig.whatsapp_send_no,
      type: "image",
      image: {
        link: product.file,
        caption: `*${product.title}*\n\n${product.description}\n\nPrice: ${product.price} PKR`,
      },
    };
    return await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${envConfig.whatsapp_access_token}`,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log("whatsapp send message error");
  }
};
