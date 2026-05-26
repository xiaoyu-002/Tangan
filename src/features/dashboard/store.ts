import { create } from "zustand";
import type { DashboardFilter } from "./types";

const initialFilter: DashboardFilter = {
  keyword: "",
  region: "ALL",
  channel: "ALL",
};

interface DashboardState {
  filter: DashboardFilter;
  selectedProductId: string | null;
  setFilter: (patch: Partial<DashboardFilter>) => void;
  resetFilter: () => void;
  setSelectedProductId: (id: string | null) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  filter: initialFilter,
  selectedProductId: null,
  setFilter: (patch) => set((state) => ({ filter: { ...state.filter, ...patch } })),
  resetFilter: () => set({ filter: initialFilter, selectedProductId: null }),
  setSelectedProductId: (selectedProductId) => set({ selectedProductId }),
}));
