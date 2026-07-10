import type { WeightIncident } from "./incident";

export type LockReason =
  | "WEIGHT_MISMATCH"
  | "ITEM_NOT_PLACED"
  | "UNSCANNED_ITEM"
  | "ITEM_WEIGHT_MISMATCH"
  | "AGE_RESTRICTION";
