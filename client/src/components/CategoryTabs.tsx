import type { Category } from "../types";

type Props = {
  categories: Category[];
  selectedId?: string;
  onSelect: (id: string | undefined) => void;
};

export function CategoryTabs({ categories, selectedId, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto py-2 scrollbar-hide">
      <button
        type="button"
        onClick={() => onSelect(undefined)}
        className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
          selectedId === undefined
            ? "gradient-primary text-white shadow-glow"
            : "bg-kiosk-bg text-kiosk-text-muted hover:bg-kiosk-bg hover:text-kiosk-text border border-kiosk-border"
        }`}
      >
        Все
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
            selectedId === cat.id
              ? "gradient-primary text-white shadow-glow"
              : "bg-kiosk-bg text-kiosk-text-muted hover:bg-kiosk-bg hover:text-kiosk-text border border-kiosk-border"
          }`}
        >
          {cat.icon && <span className="mr-1.5">{cat.icon}</span>}
          {cat.name}
        </button>
      ))}
    </div>
  );
}
