import { Suspense, useEffect, useState } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import router from "./routes/router";
import { Loader } from "./modules/shared/components/loader";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useDataByWindowsUser } from "./modules/departments/hooks/use-data-by-windows-user";
import { useAppStore } from "./store/use-app-store";
import { useDevicesRealtime } from "./modules/devices/hooks/use-devices";
import { useDeviceConnection } from "./modules/devices/hooks/use-device-mutations";
import { useSignalRContext } from "./modules/signalR/hooks/use-signal-r-context";
import CardError from "./modules/shared/components/card-error";
import Debugger from "./modules/home/components/debugger";
import { useCheckUpdates } from "./modules/updater/hooks/use-check-updates";
import UpdateDialog from "./components/custom/update-dialog";

const App = () => {
  const {
    setSelectedDepartment,
    setUser,
    selectedDepartment,
    user,
    selectedDevice,
    setOnlineDevice,
  } = useAppStore();
  const dataByWindowsUserQuery = useDataByWindowsUser();
  const updateMutation = useCheckUpdates();
  const update = updateMutation.data;

  const { connectDeviceMutation } = useDeviceConnection();
  const signalR = useSignalRContext();

  useDevicesRealtime(
    {
      where: [
        {
          field: "idDepartment",
          operator: "==",
          value: selectedDepartment?.id,
        },
      ],
    },
    {
      enabled: Boolean(selectedDepartment?.id),
    },
  );

  const dataWindowsUser = dataByWindowsUserQuery.data;

  const [trayInicialized, setTrayInicialized] = useState(false);

  const [firstConnection, setFirstConnection] = useState(false);

  const startTray = async () => {
    /*  if (trayInicialized) return
     try {
       const tray = await TrayIcon.new({ tooltip: 'Secac' });
       const menu = await Menu.new();
 
       const menuItemClose = await MenuItem.new({
         text: 'Salir',
         enabled: true,
         action: async () => {
           await exit(0)
         },
       })
 
       const menuItemShow = await MenuItem.new({
         text: 'Abrir',
         enabled: true,
         action: async () => {
           await getCurrent().unminimize()
           await getCurrent().show()
           await getCurrent().setFocus()
         },
       })
 
 
 
             const xdImg = await IconMenuItem.new({
              text: 'Icon me!',
              enabled: true,
              icon: "icons/icon.png",
              action: () => {
                console.log('icon!');
              },
            }) 
 
       await menu.append(menuItemShow)
       await menu.append(menuItemClose)
       //await menu.append(xdImg)
       await tray.setMenu(menu);
 
         tray.setIcon("icons/icon.png")
         tray.setIconAsTemplate(true) 
       tray.setTooltip('new tooltip');
 
       setTrayInicialized(true)
 
     } catch (error) {
       console.log(error);
     } */
  };

  useEffect(() => {
    startTray();
  }, []);

  const startConnectionDevice = async () => {
    signalR.on("ConnectDevice", (msg) => {
      console.log(msg, "XD");
    });

    signalR.on("DisconnectMessage", async () => {
      await signalR.stop();
    });

    if (signalR?.state !== "Connected") {
      await signalR.start();
    }

    const payload = {
      idDevice: selectedDevice.id,
      idUser: user.id,
    };

    await connectDeviceMutation.mutateAsync(payload);
    setFirstConnection(true);
  };

  useEffect(() => updateMutation.mutate(), []);

  useEffect(() => {
    if (
      selectedDevice?.id &&
      user?.id &&
      !firstConnection &&
      signalR?.state === "Connected"
    ) {
      startConnectionDevice();
    }
  }, [selectedDevice, signalR?.state, firstConnection]);

  useEffect(() => {
    if (dataWindowsUser?.deparment)
      setSelectedDepartment(dataWindowsUser.deparment);
    if (dataWindowsUser?.user) setUser(dataWindowsUser.user);
  }, [dataWindowsUser]);

  /*   useEffect(() => {
      setOnlineDevice(true)
      if (SignalRContext.connection?.state !== "Connected") return
  
      (async () => {
        const payload = {
          idDevice: selectedDevice.id,
          idUser: user.id
        }
        await SignalRContext.invoke('ConnectDevice', payload)
      })()
    }, [SignalRContext.connection?.state])
  
    SignalRContext.useSignalREffect(
      "ConnectDevice",
      (message) => {
        console.log(message);
      },
      []
    );
  
    SignalRContext.useSignalREffect(
      "DisconnectMessage", // Your Event Key
      (message) => {
  
        console.log("🚀 ~ App ~ message:", message)
        setOnlineDevice(false)
  
      },
      []
    ); */

  if (dataByWindowsUserQuery.isLoading) return <Loader />;
  if (dataByWindowsUserQuery.isPending) return <Loader />;
  if (dataByWindowsUserQuery.isError)
    return (
      <CardError
        className="h-screen"
        onRetry={() => {
          dataByWindowsUserQuery.refetch();
        }}
      />
    );

  if (!selectedDepartment?.id || !user?.id) return <h1>SIN DATOS</h1>;

  return (
    <TooltipProvider delayDuration={0}>
      <Suspense fallback={<Loader />}>
        <RouterProvider
          router={createBrowserRouter(router(true), {
            basename: import.meta.env.BASE_URL,
          })}
        />

        <Toaster position="bottom-right" />

        <UpdateDialog update={update} cancellable={false} />

        {/* FLOATING FAB RIGHT */}
        <div className="fixed bottom-4 right-4">
          <Debugger />
        </div>
      </Suspense>
    </TooltipProvider>
  );
};

export default App;
