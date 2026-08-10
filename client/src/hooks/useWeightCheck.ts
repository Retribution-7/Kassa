import { useEffect, useRef } from "react";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import { useLockStateStore } from "../store/useLockStateStore";
import {
  useWeightControlStore,
  weightControlSelector,
} from "../store/useWeightControlStore";
import { CartItemStatus } from "../types/cart";

export type WeightCheckStatus = "ok" | "mismatch" | "waiting";

export function useWeightCheck({ enableLock = true } = {}) {
  const expectedWeight = useCartStore(cartSelectors.expectedWeight);
  const actualWeight = useWeightControlStore((s) => s.currentWeight);
  const isStable = useWeightControlStore((s) => s.isStable);
  const status = useWeightControlStore(
    weightControlSelector.status(expectedWeight),
  );
  const tolerance = useWeightControlStore((s) => s.tolerance);
  const items = useCartStore(cartSelectors.items);
  const hasPendingItems = useCartStore(cartSelectors.hasPendingItems);
  const confirmItem = useCartStore((s) => s.confirmItem);
  const isLocked = useLockStateStore((s) => s.isLocked);

  const setLock = useLockStateStore((s) => s.setLock);
  const prevStatusRef = useRef<WeightCheckStatus>(status);

  const allConfirmed =
    items.length > 0 &&
    items.every((i) => i.status === CartItemStatus.CONFIRMED);
  const noPending = items.length === 0 || allConfirmed;
  const weightDropped =
    allConfirmed &&
    actualWeight < expectedWeight - tolerance &&
    status === "mismatch";
  const weightIncreased =
    noPending &&
    actualWeight > expectedWeight + tolerance &&
    status === "mismatch";

  useEffect(() => {
    if (hasPendingItems && isStable) {
      const weightDelta = actualWeight - expectedWeight;
      const pendingItem = items.find(
        (i) => i.status === CartItemStatus.PENDING,
      );
      if (pendingItem && Math.abs(weightDelta) <= tolerance)
        confirmItem(pendingItem.product.id);
    }
    if (
      enableLock &&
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
  }, [
    hasPendingItems,
    isStable,
    items,
    status,
    isLocked,
    expectedWeight,
    actualWeight,
    setLock,
    confirmItem,
    tolerance,
    enableLock,
  ]);

  return {
    expectedWeight,
    actualWeight,
    difference: Math.abs(expectedWeight - actualWeight),
    isWithinTolerance: status === "ok",
    status,
    weightDropped,
    weightIncreased,
  };
}
