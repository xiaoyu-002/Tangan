import { create } from "zustand";

interface SalesState {
  currency: "USD" | "CNY";
  setCurrency: (currency: "USD" | "CNY") => void;
}

export const useSalesStore = create<SalesState>((set) => ({
  currency: "USD",
  setCurrency: (currency) => set({ currency }),
}));
