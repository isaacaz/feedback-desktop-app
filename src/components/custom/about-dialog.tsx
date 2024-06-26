import { useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { UpdateIcon } from "@radix-ui/react-icons"
import { getName, getTauriVersion, getVersion } from "@tauri-apps/api/app"
import { arch } from "@tauri-apps/api/os"
import { open } from "@tauri-apps/api/shell"
import { Icons } from "./icons"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { UpdateResult, installUpdate, onUpdaterEvent } from "@tauri-apps/api/updater";
import { relaunch } from "@tauri-apps/api/process";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { AppWindowIcon } from "lucide-react"
import { useCheckUpdates } from "@/modules/updater/hooks/use-check-updates"
import { cn } from "@/lib/utils"

export function AboutDialog() {
  const updateMutation = useCheckUpdates()

  const update = updateMutation.data

  const [updateText, setUpdateText] = useState("")
  const [version, setVersion] = useState("")
  const [name, setName] = useState("")
  const [tauriVersion, setTauriVersion] = useState("")
  const [arc, setArc] = useState("")

  getVersion().then((x) => setVersion(x))
  getName().then((x) => setName(x))
  getTauriVersion().then((x) => setTauriVersion(x))
  arch().then((x) => setArc(x))

  const onCheckUpdates = async () => {
    updateMutation.mutate()

  }



  return (
    <>


      <DialogContent className="overflow-clip pb-2">
        <DialogHeader className="flex items-center text-center">
          <div className="rounded-full bg-background p-[6px] text-slate-600 drop-shadow-none transition duration-1000 hover:text-slate-800 hover:drop-shadow-[0_0px_10px_rgba(0,10,50,0.50)] dark:hover:text-slate-400 ">
            <Icons.logo className="h-12 w-12" />
          </div>

          <DialogTitle className="flex flex-col items-center gap-2 pt-2">
            FeedBack ({name})
            <span className="flex gap-1 font-mono text-xs font-medium">
              Version {version} ({arc})
              <span className="font-sans font-medium text-gray-400">
                (
                <span
                  className="cursor-pointer text-blue-500"
                  onClick={() =>
                    open("https://tarija.upds.edu.bo/secac/releases")
                  }
                >
                  Notas de la version
                </span>
                )
              </span>
            </span>
          </DialogTitle>


          <DialogDescription className="text-foreground">
            FeedBack (Sistema de Evaluación de la Calidad en la Atención al Cliente) permite a los clientes calificar su experiencia al momento de ser atendidos.
          </DialogDescription>

          <span className="text-xs text-gray-400">{updateText}</span>
          <DialogDescription className="flex flex-row"></DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-row items-center border-t pt-2 text-slate-400 ">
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
            <UpdateIcon className={cn([
              updateMutation.isPending ? "animate-spin" : "",
            ])} /> Buscar actualizaciones
          </Button>
          <DialogPrimitive.Close
            type="submit"
            className={buttonVariants({ variant: "ghost", className: "h-7" })}
          >
            Cerrar
          </DialogPrimitive.Close>

          <Dialog open={update?.shouldUpdate} onOpenChange={(e) => {
            if (e === false) {
              updateMutation.reset()
            }
          }}>
            <DialogContent>
              {update && <UpdateCard update={update} />}
            </DialogContent>
          </Dialog>

        </DialogFooter>
      </DialogContent>
    </>
  )
}

const UpdateCard = ({ update }: { update: UpdateResult }) => {

  const handleUpdate = async () => {
    if (update.shouldUpdate) {
      const unlisten = await onUpdaterEvent(({ error, status }) => {
        // info(`Updater event Error:${error}, Status${status}`)
        console.log('Updater event', error, status)
      })

      try {
        //info('Installing update');
        await installUpdate()
        //info('Update installed, relaunching app');
        await relaunch()
      } catch (err) {
        console.log("🚀 ~ handleUpdate ~ err:", err)
        //       error(err as string);
      } finally {
        unlisten()
      }
    }
  }

  const formatText = (text) => {
    const html = text
      .replace(/\r\n/g, '\n') // Normalizar saltos de línea
      .replace(/\n\n/g, '</p><p>') // Párrafos
      //  .replace(/\n/g, '<br />') // Saltos de línea dentro de párrafos
      //  .replace(/^\s*-\s+/gm, '<li>') // Listas no numeradas
      .replace(/<\/li><br \/>/g, '</li>') // Cerrar elementos de lista
      .replace(/<\/p><p>/g, '</p>\n<p>') // Agregar saltos de línea entre párrafos
      .replace(/<p><br \/>/g, '<p>') // Evitar párrafos vacíos al inicio
      .replace(/\s*\n\s*/g, '<br />') // Saltos de línea al final


    return html
  };


  const bodyFormat = formatText(update.manifest.body)

  return <>
    <CardHeader className="flex items-center justify-between">
      <div className="flex items-center gap-4 mb-3">
        <AppWindowIcon className="w-8 h-8" />
        <div className="space-y-1">
          <CardTitle>Secac</CardTitle>
          <div className="text-sm text-gray-500 dark:text-gray-400">Nueva version disponible</div>
        </div>
      </div>
      <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium dark:bg-gray-800">v{update.manifest.version}</div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="text-sm text-gray-500 dark:text-gray-400">
        <p>Esta nueva versión incluye:</p>
        <ul className="list-disc pl-4 space-y-2 mt-2">
          <div dangerouslySetInnerHTML={{ __html: bodyFormat }} />
        </ul>
      </div>
      <div className="flex gap-2">
        <Button size="lg" className="flex-1" onClick={handleUpdate} >
          Instalar v{update.manifest.version}
        </Button>
        <Button size="lg" variant="outline" className="flex-1">
          Cancelar
        </Button>
      </div>
    </CardContent>
  </>
}