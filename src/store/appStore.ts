import { create } from "zustand";

export type RefreshMode = "live" | "pause";

interface AppState {
  refreshMode: RefreshMode;
  setRefreshMode: (mode: RefreshMode) => void;
}

export const useAppStore = create<AppState>((set) => ({
  refreshMode: "live",
  setRefreshMode: (refreshMode) => set({ refreshMode }),
}));
