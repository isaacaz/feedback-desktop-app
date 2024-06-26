import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
//import { UserAuth } from "@/modules/auth/data/schema";
type UserAuth = any
export type StatusType =
  | "pending"
  | "no-authenticated"
  | "authenticated"
  | "in progress";

type State = {
  status: StatusType;
  user: UserAuth;
  token?: string;
};

type Actions = {
  setToken: (token: string) => void;
  setUser: (user: UserAuth) => void;
  signIn: (data: UserAuth) => void;
  signOut: () => void;
  setStatus: (status: StatusType) => void;
};

const initialStore: State = {
  status: localStorage.getItem("session") ? "pending" : "no-authenticated",
  user: {} as UserAuth,
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setToken: (token) => set((state) => ({ ...state, token })),
  setUser: (user) => set((state) => ({ ...state, user })),
  signIn: (data) =>
    set(() => {
      localStorage.setItem("session", "active");
      return {
        status: "authenticated",
        /*     user: data.data,
        token: data.token, */
      };
    }),
  signOut: () => {
    localStorage.removeItem("session");

    return set(() => ({
      ...initialStore,
      token: undefined,
      status: "no-authenticated",
    }));
  },
  setStatus: (status) => set((state) => ({ ...state, status })),
});

export const useAuthStore = create(
  persist(storeData, {
    name: "auth-store",
    storage: createJSONStorage(() => localStorage),
    partialize: ({ token }) => ({ token }),
    /*   partialize(state) {
      const { token, ...rest } = state
      return token
    }, */
  }),
);

mountStoreDevtool("auth-store", useAuthStore);
