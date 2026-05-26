import { create } from "zustand";

interface UserState {
  name: string;
  role: "owner" | "analyst";
  region: string;
}

export const useUserStore = create<UserState>(() => ({
  name: "独立开发者",
  role: "owner",
  region: "CN / Global",
}));
