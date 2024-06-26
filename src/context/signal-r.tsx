//import { HttpTransportType } from "@microsoft/signalr";
import { useAppStore } from "@/store/use-app-store";
import { createSignalRContext } from "react-signalr/signalr";

export const SignalRContext = createSignalRContext();

export const SignalRProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const { selectedDevice, onlineDevice } = useAppStore()

    return (
        <SignalRContext.Provider
            // withCredentials={false}
            skipNegotiation={false}
            // transport={HttpTransportType.WebSockets}
            //  accessTokenFactory={() => ''}
            //dependencies={[selectedDevice?.id]}
            connectEnabled={onlineDevice}
            //connectEnabled={Boolean(selectedDevice?.isOnline)}
            url={"https://localhost:7210/device-connection"}
            automaticReconnect

        >
            {children}
        </SignalRContext.Provider >
    );
};