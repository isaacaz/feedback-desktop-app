import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Power,
  PowerOff,
  Sigma,
  SigmaIcon,
  SmartphoneIcon,
  User,
} from "lucide-react";
import { Device } from "../data/schema";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/use-app-store";
import {
  useDeviceConnection,
  useDeviceUpdate,
} from "../hooks/use-device-mutations";
import { useUser } from "@/modules/users/hooks/use-users";
import { formatDistanceToNow } from "date-fns";
import es from "date-fns/locale/es";
import { SignalRContext } from "@/context/signal-r";
import { useSignalRContext } from "@/modules/signalR/hooks/use-signal-r-context";
import { Badge } from "@/components/ui/badge";

type DeviceDisplayProps = React.HTMLAttributes<HTMLDivElement> & {
  device: Device;
};

export const DeviceDisplay: React.FC<DeviceDisplayProps> = (props) => {
  const {
    device: { deviceName, name, idUser, isOnline, lastActivity, id },
    className,
    ...rest
  } = props;

  const { selectedDevice, user, setSelectedDevice, setOnlineDevice } =
    useAppStore();
  const { connectDeviceMutation, disconnectDeviceMutation } =
    useDeviceConnection();
  const { disconnectDeviceMutation: disconnectPrevDeviceMutation } =
    useDeviceConnection();

  const signalR = useSignalRContext();

  const userQuery = useUser(idUser, {
    enabled: Boolean(idUser),
  });

  const userDevice = userQuery.data;

  const sameDevice = selectedDevice?.id === id;

  const handleSelectDevice = async () => {
    setOnlineDevice(true);
    if (!user?.id) return;

    /*  if (SignalRContext?.connection?.state !== "Connected") {
             await SignalRContext.connection.start()
         } */

    console.log("🚀 ~ handleSelectDevice ~ signalR:", signalR);
    if (signalR?.state === "Connected") {
      await disconnectPrevDeviceMutation.mutateAsync(props.device.id);
    }

    if (signalR?.state !== "Connected") {
      console.log("NO CONEECTEC,", signalR.state);
      await signalR.start();

      signalR.on("ReceiveMessage", (msg) => console.log(msg));
      signalR.on("DisconnectMessage", (msg) => console.log(msg));
    }

    const payload = {
      idDevice: id,
      idUser: user.id,
    };

    await connectDeviceMutation.mutateAsync(payload);

    setSelectedDevice(props.device);
    /*     updateDeviceBackgroundMutation.mutateAsync({
                id: selectedDevice.id,
                idUser: "",
                isOnline: false,
                lastActivity: new Date()
            },)
    
            updateDeviceMutation.mutateAsync({
                id,
                idUser: user.id,
                isOnline: true,
                lastActivity: new Date()
            })
    
            setSelectedDevice({
                ...props.device,
                isOnline: true
            }) */
  };

  const handleCloseSession = async () => {
    /*  setSelectedDevice({
             ...props.device,
             isOnline: false
         }) */
    //  signalR.on('ReceiveMessage', (msg) => console.log(msg))
    //   signalR.on('DisconnectMessage', (msg) => console.log(msg))
    console.log("🚀 ~ handleCloseSession ~ signalR?.state :", signalR?.state);

    if (signalR?.state !== "Connected") {
      await signalR.start();
    }

    //await disconnectDeviceMutation.mutateAsync(props.device.id)
    await signalR.invoke("DisconnectDevice", props.device?.id);
    //     await SignalRContext.invoke('DisconnectDevice', 'nKlKRcKeQfjE2M3i10G2')

    /* updateDeviceMutation.mutateAsync({
            id,
            idUser: "",
            isOnline: false,
            lastActivity: new Date()
        }) */
  };

  const isMiDeviceConnected = selectedDevice?.id === id && isOnline;

  const isLoading =
    connectDeviceMutation.isPending ||
    disconnectDeviceMutation.isPending ||
    disconnectPrevDeviceMutation.isPending;

  return (
    <Card
      className={cn([
        "relative ",
        isMiDeviceConnected ? "border-2 border-primary/80" : "",
        className,
      ])}
      {...rest}
    >
      <CardHeader className="flex items-center gap-4">
        <div className="bg-gray-100 p-3 rounded-md dark:bg-gray-800">
          <SmartphoneIcon className="w-6 h-6" />
        </div>
        <div>
          <CardTitle>{name}</CardTitle>
        </div>

        {/* STATUS ABSOLUTE RIGT */}
        <div
          className={cn([
            "absolute right-2 top-2",
            "p-2 rounded-full",
            isOnline ? "bg-green-500 text-white" : "bg-red-500 text-white",
          ])}
        >
          {isOnline ? (
            <Power className="size-4" />
          ) : (
            <PowerOff className="size-4" />
          )}
        </div>

        {/* MY DEVICE INDICATOR */}
        {isMiDeviceConnected && (
          <div className="absolute left-0 -top-8  ">
            <Badge className="text-[10px]">
              <User className="size-3" /> Mi dispositivo
            </Badge>
          </div>
        )}
      </CardHeader>
      <CardContent className="grid gap-4  ">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Dispositivo
          </div>
          <div className="font-medium">{deviceName}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Sistema Operativo
          </div>
          <div className="font-medium">Android 14</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500 dark:text-gray-400">Ip</div>
          <div className="font-medium">192.168.43.5</div>
        </div>

        {/* USER ACTIVE */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Usuario
          </div>
          <div className="font-medium">{userDevice?.name ?? "Sin Usuario"}</div>
        </div>

        {/* LAST ACTIVITY */}
        {Boolean(lastActivity) && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Ultima actividad
            </div>
            <div className="font-medium">
              {formatDistanceToNow(lastActivity, {
                //@ts-ignore
                locale: es,
              })}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="">
        {/* <Button onClick={handleSelectDevice} className="w-full" disabled={!activeButton}>{sameDevice ? "Seleccionado" : "Seleccionar"}</Button> */}
        {isOnline ? (
          <Button
            variant="destructive"
            onClick={handleCloseSession}
            className="w-full"
            disabled={isLoading}
          >
            Terminar Sesion
          </Button>
        ) : (
          <Button
            onClick={handleSelectDevice}
            className="w-full"
            disabled={isLoading}
          >
            {sameDevice && isOnline ? "Seleccionado" : "Seleccionar"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

/* https://github.com/tauri-apps/tauri/blob/964d81ff01a076516d323546c169b2ba8156e55a/tooling/bundler/src/bundle/windows/templates/main.wxs#L102 */
/* {{product_name}} */
