import axios from "axios";

export const backend_url = import.meta.env.VITE_BACKEND_URL;

export const api = axios.create({
  baseURL: `${backend_url}/api`,
  withCredentials: true,
});
