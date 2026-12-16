import axios from "axios";

export const marketstackApi = axios.create({
  baseURL: "https://api.marketstack.com/v1",
  method: "GET",
  params: {
    access_key: import.meta.env.VITE_MARKETSTACK_ACCESS_KEY,
  },
});
