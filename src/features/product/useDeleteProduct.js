import { axiosInstance } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

export const useDeleteProduct = ({onSuccess}) => {
    return useMutation({
    mutationKey: ["delete"],
    mutationFn: async (id) => {
      const response = await axiosInstance.delete(`/products/${id}`);
      return response.data;
    },
    onSuccess,
    })
}