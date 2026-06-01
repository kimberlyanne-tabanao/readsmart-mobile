import axios from "axios";

const API = axios.create({
  baseURL:  "https://readsmart-backend.onrender.com/api",
});

export default API;
