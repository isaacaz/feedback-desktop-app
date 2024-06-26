import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";

export type FakeUser = {
  email: string;
  idDepartment: string;
}

type State = {
  fakeUser: FakeUser | null;
};

type Actions = {
  setFakeUser: (fakeUser: FakeUser) => void;
  removeFakeUser: () => void;
};

const initialStore: State = {
  fakeUser: null
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setFakeUser: (fakeUser) => set({ fakeUser }),
  removeFakeUser: () => set({ fakeUser: null }),
});

export const useDebugger = create(
  persist(storeData, {
    name: "debugger-store",
    storage: createJSONStorage(() => localStorage),
  }),
);

mountStoreDevtool("auth-store", useDebugger);
