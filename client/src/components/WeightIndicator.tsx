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

  return (
    <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-gray-50">
      <div className="text-sm text-gray-500 uppercase tracking-wide">
        Контроль веса
      </div>

      <div className="flex gap-6">
        <div className="text-center">
          <div className="text-xs text-gray-500">Ожидаемый</div>
          <div className="text-lg font-bold">{expected} г</div>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500">Фактический</div>
          <div className="text-lg font-bold">{actual} г</div>
        </div>
      </div>

      <div
        className={`px-4 py-2 rounded-full text-sm font-medium ${
          isOk ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}
      >
        {isOk ? <span>✓ Совпадает</span> : <span>Расхождение: {diff} г</span>}
      </div>

      {!stable && (
        <div className="text-xs text-amber-600">Вес не стабилен...</div>
      )}
    </div>
  );
}
