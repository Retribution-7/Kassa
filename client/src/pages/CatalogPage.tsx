import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { CategoryTabs } from "../components/CategoryTabs";
import { ProductCard } from "../components/ProductCard";
import { WeightInputDialog } from "../components/WeightInputDialog";
import { useProducts } from "../hooks/useProducts";
import { api } from "../services/api";
import { useCartStore } from "../store/useCartStore";
import type { Category, Product } from "../types";
import { ProductUnit } from "../types/product";

export function CatalogPage() {
  const navigate = useNavigate();
  const addPending = useCartStore((s) => s.addPending);
  const items = useCartStore((s) => s.items);

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >();
  const [weightDialogProduct, setWeightDialogProduct] =
    useState<Product | null>(null);

  const { products, loading } = useProducts(selectedCategoryId);

  useEffect(() => {
    api.get("/category").then((res) => setCategories(res.data));
  }, []);

  const handleProductSelect = (product: (typeof products)[0]) => {
    if (product.unit === ProductUnit.KG) {
      setWeightDialogProduct(product);
      return;
    }
    addPending(product);
    navigate("/kiosk");
  };

  const handleWeightConfirm = (weightGrams: number) => {
    if (!weightDialogProduct) return;
    addPending(weightDialogProduct, weightGrams);
    setWeightDialogProduct(null);
    navigate("/kiosk");
  };

  const handleWeightCancel = () => {
    setWeightDialogProduct(null);
  };

  return (
    <div className="min-h-screen bg-kiosk-bg gradient-mesh">
      {/* Header */}
      <div className="glass-strong sticky top-0 z-20 border-b border-kiosk-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/kiosk")}
                className="w-10 h-10 rounded-xl bg-kiosk-bg border border-kiosk-border flex items-center justify-center hover-lift hover:border-kiosk-primary/30 transition-all"
              >
                <svg
                  className="w-5 h-5 text-kiosk-text-muted"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                  />
                </svg>
              </button>
              <div>
                <h1 className="text-xl font-bold text-kiosk-text">
                  Каталог товаров
                </h1>
                <p className="text-sm text-kiosk-text-muted">
                  {products.length} товаров
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/kiosk")}
              className="flex items-center gap-2 px-4 py-2.5 gradient-primary text-white text-sm font-semibold rounded-xl shadow-glow hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              Корзина
              {items.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-6 pt-4">
        <CategoryTabs
          categories={categories}
          selectedId={selectedCategoryId}
          onSelect={setSelectedCategoryId}
        />
      </div>

      {/* Products grid */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              "sk1",
              "sk2",
              "sk3",
              "sk4",
              "sk5",
              "sk6",
              "sk7",
              "sk8",
              "sk9",
              "sk10",
            ].map((k) => (
              <div
                key={k}
                className="h-48 rounded-2xl bg-kiosk-surface border border-kiosk-border animate-pulse"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-kiosk-text-muted animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-kiosk-bg flex items-center justify-center mb-4">
              <svg
                className="w-10 h-10 text-kiosk-border"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </div>
            <p className="font-semibold">Товары не найдены</p>
            <p className="text-sm mt-1">Попробуйте выбрать другую категорию</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <ProductCard product={product} onSelect={handleProductSelect} />
              </div>
            ))}
          </div>
        )}
      </div>
      {weightDialogProduct && (
        <WeightInputDialog
          product={weightDialogProduct}
          onConfirm={handleWeightConfirm}
          onCancel={handleWeightCancel}
        />
      )}
    </div>
  );
}
