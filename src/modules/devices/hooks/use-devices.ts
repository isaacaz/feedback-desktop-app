import {
  type UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import deviceService from "../services/device-service";
import { useEffect } from "react";
import type { Device, DeviceWithoutId } from "../data/schema";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { QueryConfig } from "@/modules/shared/types/query-config";

export const useDevices = (params?: FirebaseParamsQuery<DeviceWithoutId>, config?: QueryConfig<Device[]>) =>
  useQuery({
    queryKey: ["devices"],
    queryFn: () => deviceService.getAll(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });



type Config = Omit<UndefinedInitialDataOptions<Device>, "queryKey" | "queryFn">;

export const useDevice = (id: string, config?: Config) =>
  useQuery({
    queryKey: ["devices", id],
    queryFn: () => deviceService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useDeviceRealtime = (id: string) => {
  const queryClient = useQueryClient();
  //const { clearDevice } = useDeviceStore();

  useEffect(() => {
    const unsubscribe = deviceService.getByIdRealtime(
      id,
      (data) => {
        queryClient.setQueryData(["devices", id], data);
      },
      (err) => {
        //clearDevice();
        queryClient.setQueryData(["devices", id], null);
        unsubscribe?.();
      },
    );

    return () => unsubscribe?.();
  }, [id]);

  return;
};


export const useDevicesRealtime = (params?: FirebaseParamsQuery<DeviceWithoutId>, config?: { enabled: boolean }) => {
  const queryClient = useQueryClient();
  //const { clearDevice } = useDeviceStore();


  useEffect(() => {
    if (!config?.enabled) return
    const unsubscribe = deviceService.getAllRealtime(
      params,
      (data) => {
        queryClient.setQueryData(["devices"], data);
      },
      (err) => {
        //clearDevice();
        queryClient.setQueryData(["devices"], []);
        unsubscribe?.();
      },
    );

    return () => unsubscribe?.();
  }, [params, config]);

  return;
};

