export type LoyaltyCard = {
  id: string;
  cardNumber: string;
  phone: string | null;
  name: string | null;
  bonusBalance: number;
  level: "BASIC" | "SILVER" | "GOLD";
  discount: string;
  createdAt: string;
  updatedAt: string;
};
