import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { UpdateIcon } from "@radix-ui/react-icons";
import { getName, getTauriVersion, getVersion } from "@tauri-apps/api/app";
import { arch } from "@tauri-apps/api/os";
import { open } from "@tauri-apps/api/shell";
import { Icons } from "./icons";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  UpdateResult,
  UpdateStatus,
  installUpdate,
  onUpdaterEvent,
} from "@tauri-apps/api/updater";
import { relaunch } from "@tauri-apps/api/process";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CloudDownload } from "lucide-react";
import { useCheckUpdates } from "@/modules/updater/hooks/use-check-updates";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";
import { info, error } from "tauri-plugin-log-api";
import UpdateDialog from "./update-dialog";
import { confirm } from "@/modules/shared/components/confirm";

export function AboutDialog() {
  const updateMutation = useCheckUpdates();

  const update = updateMutation.data;

  const [updateText, setUpdateText] = useState("");
  const [version, setVersion] = useState("");
  const [name, setName] = useState("");
  const [tauriVersion, setTauriVersion] = useState("");
  const [arc, setArc] = useState("");

  getVersion().then((x) => setVersion(x));
  getName().then((x) => setName(x));
  getTauriVersion().then((x) => setTauriVersion(x));
  arch().then((x) => setArc(x));

  const onCheckUpdates = async () => {
    const response = await updateMutation.mutateAsync();

    if (!response.shouldUpdate) {
      confirm({
        description: "No hay actualizaciones disponibles",
      });
    }
  };

  useEffect(() => {
    updateMutation.mutate();
  }, []);

  return (
    <>
      <DialogContent className="overflow-clip pb-2">
        <DialogHeader className="flex items-center text-center">
          <div className="rounded-full bg-background p-[6px] text-slate-600 drop-shadow-none transition duration-1000 hover:text-slate-800 hover:drop-shadow-[0_0px_10px_rgba(0,10,50,0.50)] dark:hover:text-slate-400 ">
            <img
              src={"/feedback-icon.png"}
              className="size-12"
              alt="Feedback Logo"
            />
          </div>

          <DialogTitle className="flex flex-col items-center gap-2 pt-2">
            {name}
            <span className="flex gap-1 font-mono text-xs font-medium">
              Version {version} ({arc})
              <span className="font-sans font-medium text-gray-400">
                (
                <button
                  type="button"
                  className="cursor-pointer text-blue-500"
                  onClick={() =>
                    open("https://tarija.upds.edu.bo/secac/releases")
                  }
                >
                  Notas de la version
                </button>
                )
              </span>
            </span>
          </DialogTitle>

          <DialogDescription className="text-foreground">
            FeedBack (Sistema de Evaluación de la Calidad en la Atención al
            Cliente) permite a los clientes calificar su experiencia al momento
            de ser atendidos.
          </DialogDescription>

          <span className="text-xs text-gray-400">{updateText}</span>
        </DialogHeader>

        <DialogFooter className="flex flex-row items-center border-t pt-2  ">
          <div className="mr-auto flex flex-row gap-2">
            <Icons.world
              className="h-5 w-5 cursor-pointer transition hover:text-slate-300"
              onClick={() => open("https://tarija.upds.edu.bo/SANDBOX/secac")}
            />
          </div>

          <Button
            type="submit"
            variant="outline"
            className="h-7 gap-1"
            onClick={onCheckUpdates}
            disabled={updateMutation.isPending}
          >
            <UpdateIcon
              className={cn([updateMutation.isPending ? "animate-spin" : ""])}
            />{" "}
            Buscar actualizaciones
          </Button>
          <DialogPrimitive.Close
            type="submit"
            className={buttonVariants({ variant: "ghost", className: "h-7" })}
          >
            Cerrar
          </DialogPrimitive.Close>

          <UpdateDialog
            update={update}
            onClose={() => updateMutation.reset()}
          />
        </DialogFooter>
      </DialogContent>
    </>
  );
}
