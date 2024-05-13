import axios from "axios";

const paotangPassService = axios.create({
  baseURL: process.env.NEXT_PT_PASS_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

paotangPassService.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("token");
    // if (token) {
    //   config.headers["Authorization"] = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return error;
  }
);

export default paotangPassService;
