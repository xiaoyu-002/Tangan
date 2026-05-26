import { create } from "zustand";

interface UserPortraitState {
  activeSegmentId: string | null;
  setActiveSegmentId: (id: string | null) => void;
}

export const useUserPortraitStore = create<UserPortraitState>((set) => ({
  activeSegmentId: null,
  setActiveSegmentId: (activeSegmentId) => set({ activeSegmentId }),
}));
