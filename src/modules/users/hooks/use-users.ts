import { useQuery } from "@tanstack/react-query";
import userService, { type GetAllParams } from "../services/user-service";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { User, UserWithoutId } from "../data/schema";
import { QueryConfig } from "@/modules/shared/types/query-config";

export const useUsers = (
  params?: FirebaseParamsQuery<UserWithoutId>,
  config?: { enabled: boolean }
) =>
  useQuery({
    queryKey: ["users", params],
    queryFn: () => userService.getAll(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useUser = (id: string, config?: QueryConfig<User>) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => userService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useUsersByRole = (idRol: string) =>
  useQuery({
    queryKey: ["users", "roles", idRol],
    queryFn: () => userService.getUsersByRole(idRol),
    staleTime: 1000 * 60 * 60,
  });
