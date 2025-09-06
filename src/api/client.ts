import axios from "axios";
import { reportAppError } from "../error/reportAppError";

export const axiosInstance = (() => {
  return axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
      Accept: "application/json, text/plain, */*",
    },
  });
})();

export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get("/users");
    return response.data;
  } catch (error) {
    reportAppError(error);
  }
};
