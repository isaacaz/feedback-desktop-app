import { useEffect, useRef, useState } from 'react';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

const useSignalR = (url: string) => {
    const [connection, setConnection] = useState<HubConnection>()

    useEffect(() => {
        if (!connection) {
            const connection = new HubConnectionBuilder()
                .withUrl(url)
                .configureLogging(LogLevel.Information)
                .build();

            connection.start()
                .then(() => null)
                .catch(err => console.error('SignalR connection error: ', err));

            setConnection(connection);
        }

        return () => {
            if (connection) {
                connection.stop()
                    .then(() => null)
                    .catch((err: any) => console.error('SignalR disconnection error: ', err));
            }
        };
    }, [url]);

    return connection
};

export default useSignalR;
