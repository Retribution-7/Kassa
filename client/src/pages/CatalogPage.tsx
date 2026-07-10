import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { CategoryTabs } from "../components/CategoryTabs";
import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import { api } from "../services/api";
import { useCartStore } from "../store/useCartStore";
import type { Category } from "../types";

export function CatalogPage() {
  const navigate = useNavigate();
  const addPending = useCartStore((s) => s.addPending);
  const confirmItem = useCartStore((s) => s.confirmItem);

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >();

  const { products, loading } = useProducts(selectedCategoryId);

  useEffect(() => {
    api.get("/category").then((res) => setCategories(res.data));
  }, []);

  const handleSelect = (id: string | undefined) => {
    setSelectedCategoryId(id);
  };

  const handleProductSelect = (product: (typeof products)[0]) => {
    addPending(product);
    confirmItem(product.id);
    navigate("/kiosk");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Каталог</h1>
          <button
            type="button"
            onClick={() => navigate("/kiosk")}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            ← Назад к кассе
          </button>
        </div>

        <CategoryTabs
          categories={categories}
          selectedId={selectedCategoryId}
          onSelect={handleSelect}
        />

        <div className="mt-6">
          {loading ? (
            <div className="text-center py-12 text-gray-500">Загрузка...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Товары не найдены
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={handleProductSelect}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
