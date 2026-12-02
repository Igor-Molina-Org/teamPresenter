import axios from "axios";

export const workersApi = axios.create({
  baseURL: import.meta.env.BASE_URL ?? "http://localhost:3000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
