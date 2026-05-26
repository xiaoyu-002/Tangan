import { create } from "zustand";

interface ProductsState {
  keyword: string;
  setKeyword: (keyword: string) => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  keyword: "",
  setKeyword: (keyword) => set({ keyword }),
}));
