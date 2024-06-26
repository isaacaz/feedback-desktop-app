import { useMutation } from "@tanstack/react-query";
import {  checkUpdate, } from "@tauri-apps/api/updater";

export const useCheckUpdates = () => {
	return useMutation({
		mutationFn: () => checkUpdate(),
		mutationKey: ["check-updates"],
	})
}