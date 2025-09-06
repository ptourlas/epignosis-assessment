import { create } from "zustand";
import type { User } from "../types";

type Store = {
  selectedUser: User | undefined;
  selectUser: (u: User) => void;
  deselect: () => void;
};

export const useStore = create<Store>()((set) => ({
  selectedUser: undefined,
  selectUser: (u: User) => set(() => ({ selectedUser: u })),
  deselect: () => set(() => ({ selectedUser: undefined })),
}));
