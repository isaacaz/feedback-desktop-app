import { useContext } from "react";
import { SignalRContext } from "../context/signal-r";

export const useSignalRContext = () => {
          return useContext(SignalRContext);
};