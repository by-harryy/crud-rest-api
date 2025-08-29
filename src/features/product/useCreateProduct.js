import { axiosInstance } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

export const useCreateProduct = ({ onSuccess }) => {
  return useMutation({
    mutationKey: ["post"],
    mutationFn: async (body) => {
      const response = await axiosInstance.post("/products", body);
      return response.data;
    },
    onSuccess,
  });
};
