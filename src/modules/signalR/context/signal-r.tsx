import React, { createContext, useContext } from 'react';
import useSignalR from '../hooks/use-signal-r';

type SignalRContextType = ReturnType<typeof useSignalR>;


export const SignalRContext = createContext<SignalRContextType>(null);

type SignalRProviderProps = {
    url: string;
}

export const SignalRProvider: React.FC<React.PropsWithChildren<SignalRProviderProps>> = ({ url, children }) => {
    const connection = useSignalR(url);

    return (
        <SignalRContext.Provider value={connection}>
            {children}
        </SignalRContext.Provider>
    );
};


