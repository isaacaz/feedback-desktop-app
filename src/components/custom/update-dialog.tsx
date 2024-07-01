import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  type UpdateResult,
  type UpdateStatus,
  installUpdate,
  onUpdaterEvent,
} from "@tauri-apps/api/updater";
import { relaunch } from "@tauri-apps/api/process";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CloudDownload } from "lucide-react";
import Markdown from "react-markdown";
import { info, error } from "tauri-plugin-log-api";

type Props = {
  update: UpdateResult;
  onClose?: () => unknown;
  cancellable?: boolean;
};
const UpdateDialog: React.FC<Props> = ({
  update,
  cancellable = true,
  onClose,
}) => {
  return (
    <Dialog
      open={update?.shouldUpdate}
      onOpenChange={(e) => {
        if (e === false) {
          onClose?.();
        }
      }}
    >
      <DialogContent closable={cancellable}>
        <DialogTitle className="sr-only">Update</DialogTitle>
        {update && <UpdateCard update={update} cancellable={cancellable} />}
      </DialogContent>
    </Dialog>
  );
};

const UpdateCard = ({
  update,
  cancellable,
}: { update: UpdateResult; cancellable?: boolean }) => {
  const { manifest, shouldUpdate } = update;
  const [status, setStatus] = useState<UpdateStatus>();
  const handleUpdate = async () => {
    if (update.shouldUpdate) {
      const unlisten = await onUpdaterEvent(({ error, status }) => {
        info(`Updater event Error:${error}, Status${status}`);
        console.log("Updater event", error, status);
        setStatus(status);
      });

      try {
        info("Installing update");
        await installUpdate();
        info("Update installed, relaunching app");
        await relaunch();
      } catch (err) {
        console.log("🚀 ~ handleUpdate ~ err:", err);
        error(err as string);
      } finally {
        unlisten();
      }
    }
  };

  return (
    <>
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-4 mb-3">
          <CloudDownload className="w-8 h-8" />
          <div className="space-y-1">
            <CardTitle>FeedBack</CardTitle>

            <div className="text-sm text-gray-500 dark:text-gray-400">
              Nueva version disponible
            </div>
          </div>
        </div>
        <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium dark:bg-gray-800">
          v{update.manifest.version}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Markdown className="prose dark:text-white dark:prose-h1:text-white dark:prose-h2:text-white dark:prose-h3:text-white dark:prose-h4:text-white dark:prose-p:text-white dark:prose-strong:text-white dark:prose-hr:border-border dark:prose-a:text-white">
          {manifest.body}
        </Markdown>

        <div className="flex gap-2">
          <Button
            size="lg"
            className="flex-1"
            onClick={handleUpdate}
            disabled={status === "PENDING"}
          >
            Instalar v{update.manifest.version}
          </Button>
          {cancellable && (
            <DialogClose asChild>
              <Button size="lg" variant="outline" className="flex-1">
                Cancelar
              </Button>
            </DialogClose>
          )}
        </div>
      </CardContent>
    </>
  );
};
export default UpdateDialog;
