import { create } from "zustand";
import type { WeightIncident } from "../types";

type LockStateStore = {
  isLocked: boolean;
  incident: WeightIncident | null;
  setLock: (incident: WeightIncident) => void;
  clearLock: () => void;
};

export const useLockStateStore = create<LockStateStore>((set) => ({
  isLocked: false,
  incident: null,

  setLock: (incident) => set({ isLocked: true, incident }),

  clearLock: () => set({ isLocked: false, incident: null }),
}));
