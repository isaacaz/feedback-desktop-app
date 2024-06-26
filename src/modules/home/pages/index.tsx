import { ContentLayout } from "@/components/admin-panel/content-layout"
import { DeviceDisplay } from "@/modules/devices/components/device-display"
import { useDevices } from "@/modules/devices/hooks/use-devices"
import DeviceService from "@/modules/devices/services/device-service"
import { confirm } from "@/modules/shared/components/confirm"
import { useAppStore } from "@/store/use-app-store"
import { useEffect } from "react"
import Debugger from "../components/debugger"
import { SignalRContext } from "@/context/signal-r"
import { useSignalRContext } from "@/modules/signalR/hooks/use-signal-r-context"
import { DeviceSkeleton } from "@/modules/devices/components/device-skeleton"
import CardError from "@/modules/shared/components/card-error"
import CardEmptyData from "@/modules/shared/components/card-empty-data"

const HomePage = () => {
  const { selectedDepartment, user, selectedDevice } = useAppStore()

  const signalR = useSignalRContext()

  const devicesQuery = useDevices({
    where: [
      {
        field: "idDepartment",
        operator: "==",
        value: selectedDepartment?.id
      }
    ]
  }, {
    enabled: Boolean(selectedDepartment.id)
  })

  const devices = devicesQuery.data ?? []

  const isLoading = devicesQuery.isLoading
  const isError = devicesQuery.isError
  const isEmpty = !isLoading && devices.length === 0

  useEffect(() => {
    if (!selectedDevice?.id) {
      confirm({
        description: "Selecciona un dispositivo en el cual estas trabajando. Si no seleccionas uno, no podras realizar acciones en el sistema."
      })
    }
  }, [])

  /*   useEffect(() => {
      if (signalR.state !== "Connected") return;
  
      signalR.on('DeviceConnection', (msg) => {
        console.log(msg);
      })
  
      return () => {
        console.log('CLOSING');
        signalR.off('DeviceConnection')
      }
    }, [signalR.state]) */
  if (isLoading) return <ContentLayout filled title={`${user.name} - ${selectedDepartment.name}`} navbar={false}>
    <div className="flex flex-wrap gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <DeviceSkeleton key={i} className="flex-[350px]" />
      ))}
    </div>
  </ContentLayout>

  if (isError) return <ContentLayout filled title={`${user.name} - ${selectedDepartment.name}`} navbar={false}>
    <CardError className="h-[calc(50vh)]" />
  </ContentLayout>

  if (isEmpty) return <ContentLayout filled title={`${user.name} - ${selectedDepartment.name}`} navbar={false}>
    <CardEmptyData className="h-[calc(50vh)]" />
  </ContentLayout>


  return (
    <ContentLayout filled title={`${user.name} - ${selectedDepartment.name}`} navbar={false}>
      {isLoading && <DeviceSkeleton />}
      <ul className="flex gap-4 flex-wrap">
        {devices.sort((a, b) => a.name.localeCompare(b.name)).map((device) => (
          <DeviceDisplay key={device.id} className="flex-[350px]" device={device} />
        ))}
      </ul>

      {/* FLOATING FAB RIGHT */}
      <div className="fixed bottom-4 right-4">
        <Debugger />
      </div>
    </ContentLayout>
  )
}
export default HomePage