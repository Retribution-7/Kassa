import { useEffect, useState } from "react";
import { useWeightControlStore } from "../store/useWeightControlStore";

export function DevWeightPanel() {
  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const updateWeight = useWeightControlStore((s) => s.updateWeight);
  const [inputValue, setInputValue] = useState(String(currentWeight));
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setInputValue(String(currentWeight));
  }, [currentWeight]);

  const applyWeight = () => {
    const parsed = Number.parseInt(inputValue, 10);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      updateWeight(parsed, true);
    } else {
      setInputValue(String(currentWeight));
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] animate-slide-up">
      <div className="bg-kiosk-surface/95 backdrop-blur-xl border border-kiosk-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-kiosk-bg/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse-soft" />
            <span className="text-xs font-bold text-kiosk-text-muted uppercase tracking-wider">
              Dev: Весы
            </span>
          </div>
          <svg
            className={`w-4 h-4 text-kiosk-text-muted transition-transform ${collapsed ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </button>

        {!collapsed && (
          <div className="px-4 pb-4 space-y-3">
            {/* Weight display */}
            <div className="text-center py-2">
              <div className="text-3xl font-bold text-kiosk-text font-mono">
                {currentWeight}
                <span className="text-base text-kiosk-text-muted"> г</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = Math.max(0, currentWeight - 100);
                  updateWeight(next, true);
                  setInputValue(String(next));
                }}
                className="w-10 h-10 bg-kiosk-bg border border-kiosk-border rounded-xl text-lg font-bold text-kiosk-text hover:bg-red-50 hover:border-red-200 hover:text-red-500 active:scale-90 transition-all"
              >
                −
              </button>

              <input
                type="number"
                min={0}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onBlur={applyWeight}
                onKeyDown={(e) => e.key === "Enter" && applyWeight()}
                className="flex-1 text-center text-lg font-bold border border-kiosk-border rounded-xl px-2 py-2 focus:outline-none focus:ring-2 focus:ring-kiosk-primary/30 focus:border-kiosk-primary bg-kiosk-bg transition-all w-24"
              />

              <button
                type="button"
                onClick={() => {
                  const next = currentWeight + 100;
                  updateWeight(next, true);
                  setInputValue(String(next));
                }}
                className="w-10 h-10 bg-kiosk-bg border border-kiosk-border rounded-xl text-lg font-bold text-kiosk-text hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-500 active:scale-90 transition-all"
              >
                +
              </button>
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={() => {
                updateWeight(0, true);
                setInputValue("0");
              }}
              className="w-full py-2 bg-kiosk-bg border border-kiosk-border text-kiosk-text-muted text-xs font-semibold rounded-xl hover:border-kiosk-primary/30 hover:text-kiosk-primary active:scale-[0.98] transition-all"
            >
              Обнулить
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
