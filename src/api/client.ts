import axios from "axios";
import { reportAppError } from "../error/reportAppError";

import type { FormInputs, User } from "../types";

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

export const updateUser = async (id: User["id"], payload: FormInputs) => {
  try {
    const endpoint = `/users/${id}`;
    const response = await axiosInstance.put(endpoint, payload);
    return response.data;
  } catch (error) {
    reportAppError(error);
  }
};
