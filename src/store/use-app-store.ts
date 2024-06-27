import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
import type { Department } from "@/modules/departments/data/schema";
import type { User } from "@/modules/users/data/schema";
import type { Device } from "@/modules/devices/data/schema";

type State = {
  selectedDepartment: Department;
  user: User;
  selectedDevice: Device;
  onlineDevice: boolean;
};

type Actions = {
  setSelectedDepartment: (department: Department) => void;
  setUser: (user: User) => void;
  setSelectedDevice: (device: Device) => void;
  setOnlineDevice: (onlineDevice: boolean) => void;
};

const initialStore: State = {
  selectedDepartment: {} as Department,
  user: {} as User,
  selectedDevice: {} as Device,
  onlineDevice: false,
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setSelectedDepartment: (department) =>
    set((state) => ({ ...state, selectedDepartment: department })),
  setUser: (user) => set((state) => ({ ...state, user })),
  setSelectedDevice: (device) =>
    set((state) => ({ ...state, selectedDevice: device })),
  setOnlineDevice: (onlineDevice) =>
    set((state) => ({ ...state, onlineDevice })),
});

export const useAppStore = create(
  persist(storeData, {
    name: "app-store",
    storage: createJSONStorage(() => localStorage),
    partialize: ({ onlineDevice, ...rest }) => ({ ...rest }),
  }),
);

mountStoreDevtool("app-store", useAppStore);
