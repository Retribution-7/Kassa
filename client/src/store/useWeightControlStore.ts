import { create } from "zustand";

type WeightControlStore = {
  currentWeight: number;
  isStable: boolean;
  tolerance: number;
  updateWeight: (weight: number, stable: boolean) => void;
};

export type WeightStatus = "ok" | "mismatch" | "waiting";

export const useWeightControlStore = create<WeightControlStore>((set) => ({
  currentWeight: 0,
  isStable: false,
  tolerance: Math.max(
    0,
    Number(import.meta.env.VITE_WEIGHT_TOLERANCE_GRAMS) || 20,
  ),
  updateWeight: (weight, stable) => {
    set({
      currentWeight: weight,
      isStable: stable,
    });
  },
}));

const getDiff = (state: WeightControlStore, expected: number) =>
  Math.abs(state.currentWeight - expected);

export const weightControlSelector = {
  diff: (expected: number) => (state: WeightControlStore) =>
    getDiff(state, expected),

  isWeightReady: (expected: number) => (state: WeightControlStore) =>
    state.isStable && getDiff(state, expected) <= state.tolerance,

  status:
    (expected: number) =>
    (state: WeightControlStore): WeightStatus => {
      if (!state.isStable) return "waiting";
      if (getDiff(state, expected) > state.tolerance) return "mismatch";
      return "ok";
    },

  tolerance: (state: WeightControlStore) => state.tolerance,
};
