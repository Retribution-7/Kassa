import { useEffect, useRef } from "react";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import { useLockStateStore } from "../store/useLockStateStore";
import {
  useWeightControlStore,
  weightControlSelector,
} from "../store/useWeightControlStore";

export type WeightCheckStatus = "ok" | "mismatch" | "waiting";

export function useWeightCheck() {
  const expectedWeight = useCartStore(cartSelectors.expectedWeight);
  const actualWeight = useWeightControlStore((s) => s.currentWeight);
  const status = useWeightControlStore(
    weightControlSelector.status(expectedWeight),
  );
  const isLocked = useLockStateStore((s) => s.isLocked);

  const setLock = useLockStateStore((s) => s.setLock);
  const prevStatusRef = useRef<WeightCheckStatus>(status);

  useEffect(() => {
    if (
      status === "mismatch" &&
      prevStatusRef.current !== "mismatch" &&
      !isLocked &&
      expectedWeight > 0
    ) {
      setLock({
        id: "",
        reason: "WEIGHT_MISMATCH",
        expectedWeight,
        actualWeight,
        resolution: null,
        resolvedById: null,
        transactionId: null,
        cartSnapshot: {},
        createdAt: new Date().toISOString(),
        resolvedAt: null,
      });
    }
    prevStatusRef.current = status;
  }, [status, isLocked, expectedWeight, actualWeight, setLock]);

  return {
    expectedWeight,
    actualWeight,
    difference: Math.abs(expectedWeight - actualWeight),
    isWithinTolerance: status === "ok",
    status,
  };
}
