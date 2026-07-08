export type WeightIncident = {
  id: string;
  reason: "WEIGHT_MISMATCH" | "ITEM_NOT_PLACED" | "ITEM_WEIGHT_MISMATCH";
  expectedWeight: number;
  actualWeight: number;
  resolution: string | null;
  resolvedById: string | null;
  transactionId: string | null;
  cartSnapshot: Record<string, unknown>;
  createdAt: string;
  resolvedAt: string | null;
  resolvedBy?: { id: string; name: string; role: string } | null;
};
