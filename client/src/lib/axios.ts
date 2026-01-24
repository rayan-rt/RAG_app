import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },

  /*
  while file upload
  headers: {
      "Content-Type": "multipart/form-data",
  },
  */
});

export default api;
