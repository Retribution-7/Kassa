export type Product = {
  id: string;
  barcode: string;
  name: string;
  price: string;
  unit: "PCS" | "KG";
  weightGrams: number;
  categoryId: string;
  imageUrl: string | null;
  inStock: boolean;
  ageRestrict: number | null;
  vatRate: string;
  createdAt: string;
  updatedAt: string;
};

export type ProductListResponse = {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};
