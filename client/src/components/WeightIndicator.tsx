import type { WeightCheckStatus } from "../hooks/useWeightCheck";

type Props = {
  expected: number;
  actual: number;
  stable: boolean;
  status?: WeightCheckStatus;
};

export function WeightIndicator({ expected, actual, stable, status }: Props) {
  const diff = Math.abs(expected - actual);
  const isOk = status ? status === "ok" : diff <= 20;
  const isWaiting = status === "waiting";

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* Weight display */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-kiosk-bg rounded-xl p-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-kiosk-text-muted font-medium mb-1">
            Ожидаемый
          </div>
          <div className="text-xl font-bold text-kiosk-text">
            {expected}
            <span className="text-sm font-normal text-kiosk-text-muted">
              {" "}
              г
            </span>
          </div>
        </div>
        <div className="bg-kiosk-bg rounded-xl p-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-kiosk-text-muted font-medium mb-1">
            Фактический
          </div>
          <div
            className={`text-xl font-bold ${isOk ? "text-kiosk-text" : "text-red-500"}`}
          >
            {actual}
            <span className="text-sm font-normal text-kiosk-text-muted">
              {" "}
              г
            </span>
          </div>
        </div>
      </div>

      {/* Status badge */}
      <div
        className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
          isWaiting
            ? "bg-amber-50 text-amber-600 border border-amber-200"
            : isOk
              ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
              : "bg-red-50 text-red-600 border border-red-200"
        }`}
      >
        {isWaiting ? (
          <>
            <svg
              className="w-4 h-4 animate-pulse-soft"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Взвешивание...
          </>
        ) : isOk ? (
          <>
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            Совпадает
          </>
        ) : (
          <>
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
              />
            </svg>
            Расхождение: {diff} г
          </>
        )}
      </div>

      {/* Stability indicator */}
      {!stable && (
        <div className="flex items-center justify-center gap-2 text-xs text-amber-500 animate-pulse-soft">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Вес не стабилен
        </div>
      )}
    </div>
  );
}
