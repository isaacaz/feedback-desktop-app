import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";

type ListMode = "list" | "grid";
type SizeMode = "small" | "normal" | "large";

type State = {
  listMode: ListMode;
  sizeMode: SizeMode;
};

type Actions = {
  setListMode: (mode: ListMode) => void;
  setSizeMode: (mode: SizeMode) => void;
};

const initialStore: State = {
  listMode: "grid",
  sizeMode: "normal",
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setListMode: (mode) => set((state) => ({ ...state, listMode: mode })),
  setSizeMode: (mode) => set((state) => ({ ...state, sizeMode: mode })),
});

export const useConfigPageStore = create(
  persist(storeData, {
    name: "config-page-store",
    storage: createJSONStorage(() => localStorage),
  }),
);

mountStoreDevtool("auth-store", useConfigPageStore);
