import type { WeightIncident } from "./incident";

export type LockReason =
  | "WEIGHT_MISMATCH"
  | "ITEM_NOT_PLACED"
  | "UNSANNED_ITEM"
  | "ITEM_WEIGHT_MISMATCH";

export type LockState = {
  isLocked: boolean;
  incident: WeightIncident | null;
};
