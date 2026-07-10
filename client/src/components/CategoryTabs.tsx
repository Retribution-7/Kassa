import type { Category } from "../types";

type Props = {
  categories: Category[];
  selectedId?: string;
  onSelect: (id: string | undefined) => void;
};

export function CategoryTabs({ categories, selectedId, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto py-2">
      <button
        type="button"
        onClick={() => onSelect(undefined)}
        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
          selectedId === undefined
            ? "bg-blue-500 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Все
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedId === cat.id
              ? "bg-blue-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {cat.icon && `${cat.icon} `}
          {cat.name}
        </button>
      ))}
    </div>
  );
}
