import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Department, DepartmentWithoutId } from "../data/schema";
import departmentService from "../services/department-service";

export const useDepartmentCreate = () => {
  const client = useQueryClient();

  const departmentCreateMutation = useMutation({
    mutationFn: (data: DepartmentWithoutId) =>
      toast.promise(departmentService.create(data), {
        loading: "Creando departamento...",
        error: "Error",
        success: "Departamento creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    departmentCreateMutation,
  };
};

export const useDepartmentUpdate = () => {
  const client = useQueryClient();

  const departmentUpdateMutation = useMutation({
    mutationFn: (data: Department) =>
      toast.promise(departmentService.update(data), {
        loading: "Actualizando departamento...",
        error: "Error",
        success: "Departamento actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["departments"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    departmentUpdateMutation,
  };
};
