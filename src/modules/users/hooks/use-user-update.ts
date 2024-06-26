import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { User } from "../data/schema";
import userService from "../services/user-service";

export const useUserUpdate = () => {
  const client = useQueryClient();

  const userUpdateMutation = useMutation({
    mutationFn: (data: User) =>
      toast.promise(userService.update(data), {
        loading: "Actualizando usuario...",
        error: "Error xd",
        success: "Usuario actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    userUpdateMutation,
  };
};
