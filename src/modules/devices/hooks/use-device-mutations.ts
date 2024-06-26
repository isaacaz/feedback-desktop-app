import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Device, DeviceWithoutId } from "../data/schema";
import deviceService from "../services/device-service";
import { SignalRContext } from "@/context/signal-r";
import { sleep } from "@/lib/sleep";
import { useSignalRContext } from "@/modules/signalR/hooks/use-signal-r-context";

export const useDeviceCreate = () => {
  const client = useQueryClient();
  //const { name, department } = useRegistrationDeviceStore();

  /*   const deviceCreateMutation = useMutation({
      mutationFn: () => {
        const deviceId = ExpoApplication.getAndroidId();
        const deviceName = ExpoDevice.deviceName ?? "Unknown";
  
        if (!department?.id) throw new Error("Department not found");
  
        const data: DeviceWithoutId = {
          name,
          idDepartment: department?.id,
          deviceId,
          deviceName,
          date: new Date(),
          idUser: "",
          status: "Pendiente",
        };
  
        return toast.promise(deviceService.create(data), {
          loading: "Creando dispositivo...",
          error: "Error",
          success: "Departamento creada exitosamente",
        });
      },
      onSuccess: () => {
        client.invalidateQueries({
          queryKey: ["devices"],
        });
      },
      onError: (error: any) => {
        console.log(error);
        return error;
      },
    });
  
    return deviceCreateMutation; */
};

type DeviceUpdateConfig = { silence?: boolean }

export const useDeviceUpdate = (config?: DeviceUpdateConfig) => {
  const client = useQueryClient();

  const deviceUpdateMutation = useMutation({
    mutationFn: (data: Partial<Device>) =>
      toast.promise(deviceService.update(data), {
        loading: "Actualizando dispositivo...",
        error: "Error",
        success: "Departamento actualizado exitosamente",
      }, {
        style: {
          display: config?.silence ? "none" : "flex"
        }
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return deviceUpdateMutation;
};

type DeviceConnection = {
  idDevice: string
  idUser: string
}

export const useDeviceConnection = () => {
  const queryClient = useQueryClient()
  const signalR = useSignalRContext()

  const connectDeviceMutation = useMutation({
    mutationFn: async (data: DeviceConnection) => {
      await signalR.invoke('ConnectDevice', data)
      //await SignalRContext.invoke('ConnectDevice', data)
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  const disconnectDeviceMutation = useMutation({
    mutationFn: async (deviceId: string) => {
      // await sleep(4000)
      await signalR.stop()
      //await SignalRContext.connection.start()
    },
    // onMutate: async (deviceId) => {
    //   await queryClient.cancelQueries({ queryKey: ["devices"] });
    //   const previousDevices = queryClient.getQueryData(["devices"]) as Device[];
    //   console.log("🚀 ~ onMutate: ~ previousDevices:", previousDevices)

    //   const newDevices = previousDevices?.map((device: Device) => {
    //     if (device.id === deviceId) {
    //       return { ...device, isOnline: false };
    //     }
    //     return device;
    //   });

    //   queryClient.setQueryData(["devices"], newDevices);
    //   return { previousDevices };
    // },
    // onError: (err, data, context) => {
    //   console.log("🚀 ~ useDeviceUpdate ~ err:", err)

    //   queryClient.setQueryData(["devices"], context?.previousDevices);
    // },
    // onSettled: () => {
    //   queryClient.invalidateQueries({ queryKey: ["devices"] });
    // },
  });

  return {
    connectDeviceMutation,
    disconnectDeviceMutation
  }
}