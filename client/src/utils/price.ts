export const parsePrice = (price: string): number => {
  return parseFloat(price);
};

export const formatPrice = (price: number): string => {
  return price.toFixed(2);
};
