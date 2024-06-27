
import ReactDOM from "react-dom/client";
import App from "./App"
import "./styles/windows-bar.css"
import "./index.css";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "./components/custom/theme/theme-provider";
import { listen } from "@tauri-apps/api/event";
//import { SignalRProvider } from "./context/signal-r";
import { SignalRProvider } from "./modules/signalR/context/signal-r";
import { error, attachConsole } from "tauri-plugin-log-api";
import Debugger from "./modules/home/components/debugger";

(async () => {
  const detach = await attachConsole();
})()

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      throwOnError: (e) => {
        error(`${e.name} ${e.message}`)
        return false
      }
    }
  }
})

listen("tauri://close-requested", () => {
  //sendNotification("Adios")
  console.log("ADIOS");
})


ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <ThemeProvider defaultTheme="system" storageKey="theme">
    <QueryClientProvider client={queryClient}>
      <SignalRProvider
        //url='https://tarija.upds.edu.bo/SANDBOX/secac-api/device-connection'
        url='https://tarija.upds.edu.bo/SANDBOX/secac-api/device-connection'
      >
        <App />
      </SignalRProvider>
      
      <div className="fixed bottom-4 right-4">
          <Debugger />
        </div>
      {/*  <SignalRProvider>
        <App />
      </SignalRProvider> */}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  </ThemeProvider>,
);
