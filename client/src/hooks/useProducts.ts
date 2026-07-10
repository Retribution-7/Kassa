import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { ProductListResponse } from "../types";

export function useProducts(categoryId?: string) {
  const [data, setData] = useState<ProductListResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get("/product", { params: { categoryId, limit: 20 } })
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, [categoryId]);

  return { products: data?.data ?? [], loading, meta: data?.meta };
}
