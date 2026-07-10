import type { LockReason } from "./lock";

export type WeightIncident = {
  id: string;
  reason: LockReason;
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
