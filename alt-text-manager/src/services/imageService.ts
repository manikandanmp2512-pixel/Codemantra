import axiosClient from "../api/axiosClient";

export const fetchImages = async () => {
  const response = await axiosClient.get("/images");
  return response.data;
};