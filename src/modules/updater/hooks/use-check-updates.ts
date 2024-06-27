import { useMutation } from "@tanstack/react-query";
import { checkUpdate } from "@tauri-apps/api/updater";
import { info, error } from "tauri-plugin-log-api";

export const useCheckUpdates = () => {
  return useMutation({
    mutationFn: () => {
      info("Checking for updates");
      return checkUpdate();
    },
    mutationKey: ["check-updates"],
  });
};
