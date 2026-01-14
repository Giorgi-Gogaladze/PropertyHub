import { create } from "zustand";

export type User = {
  id: string;
  email: string;
  role: string;
  createdAt: string;
};

export type UserState = {
  user: User | null | undefined;
  setUser: (user: User | null) => void;
  logout: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: undefined,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
