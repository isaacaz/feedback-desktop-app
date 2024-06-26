import { useQuery } from "@tanstack/react-query";
import departmentService from "../services/department-service";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { DepartmentWithoutId } from "../data/schema";

export const useDepartments = (params?: FirebaseParamsQuery<DepartmentWithoutId>) =>
  useQuery({
    queryKey: ["departments"],
    queryFn: () => departmentService.getAll(params),
    staleTime: 1000 * 60 * 60,
  });

export const useDepartment = (id: string) =>
  useQuery({
    queryKey: ["departments", id],
    queryFn: () => departmentService.getById(id),
    staleTime: 1000 * 60 * 60,
  });


