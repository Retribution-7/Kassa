import { useState } from "react";
import { api } from "../services/api";
import { authSelectors, useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { useLockStateStore } from "../store/useLockStateStore";
import { useWeightControlStore } from "../store/useWeightControlStore";

type Resolution = "confirm" | "remove_item" | "clear";

export function useIncidentResolution() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const isAuthenticated = useAuthStore(authSelectors.isAuthenticated);

  const clearLock = useLockStateStore((s) => s.clearLock);
  const incident = useLockStateStore((s) => s.incident);

  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const resetWeight = useWeightControlStore((s) => s.updateWeight);

  const clearCart = useCartStore((s) => s.clearCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const confirmItem = useCartStore((s) => s.confirmItem);
  const items = useCartStore((s) => s.items);

  const [qrToken, setQrToken] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [resolving, setResolving] = useState(false);

  const handleVerifyQR = async () => {
    if (!qrToken.trim()) return;
    setAuthError(null);

    try {
      const { data } = await api.post("/auth/verify-qr", { token: qrToken });
      setAuth(data.access_token, data.admin);
    } catch {
      setAuthError("Неверный QR-код. Попробуйте ещё раз.");
    }
  };

  const handleResolve = async (resolution: Resolution, onDone?: () => void) => {
    setActionError(null);
    setResolving(true);

    try {
      if (incident?.id) {
        await api.post(`/incidents/${incident.id}/resolve`, {
          resolution,
        });
      }

      if (resolution === "confirm") {
        const lastItem = items[items.length - 1];
        if (lastItem) {
          confirmItem(lastItem.product.id, currentWeight);
          resetWeight(currentWeight, true);
        }
      } else if (resolution === "remove_item") {
        const lastItem = items[items.length - 1];
        if (lastItem) removeItem(lastItem.product.id);
      } else if (resolution === "clear") {
        clearCart();
        resetWeight(0, true);
      }

      if (incident) clearLock();
      onDone?.();
    } catch (e) {
      console.error("Resolution error:", e);
      setActionError("Ошибка при разрешении инцидента.");
    } finally {
      setResolving(false);
    }
  };

  return {
    isAuthenticated,
    qrToken,
    setQrToken,
    authError,
    actionError,
    resolving,
    currentWeight,
    handleVerifyQR,
    handleResolve,
  };
}
