// src/store/useUserStore.ts
import { create } from "zustand";
import type { UserPartialUpdate } from "../types/UserTypes";


export interface User {
  id: number;
  name: string;
  role: string;
  settings: {
    theme: "light" | "dark";
    notifications: boolean;
  };
}


export interface UserStore {
  user: User | null;
  loading: boolean;

  fetchUser: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
  updateSettings: (settings: Partial<User["settings"]>) => void;
  resetUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  loading: false,

  fetchUser: async () => {
    set({ loading: true });

    // Fake API call
    const data: User = await new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            id: 1,
            name: "Vinzy",
            role: "Developer",
            settings: {
              theme: "light",
              notifications: true,
            },
          }),
        1000
      )
    );

    set({ user: data, loading: false });
  },

  // update only accepted fields
  updateUser: (data: UserPartialUpdate) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),

  updateSettings: (settings: Partial<User["settings"]>) =>
    set((state) => ({
      user: state.user
        ? {
          ...state.user,
          settings: {
            ...state.user.settings,
            ...settings,
          },
        }
        : null,
    })),

  resetUser: () => set({ user: null }),
}));
