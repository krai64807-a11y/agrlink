import axios from "axios";

const API = axios.create({
  baseURL: "https://agrilink1.onrender.com/api",
});

export default API;
