export enum LoyaltyCardLevel {
  BASIC = "BASIC",
  SILVER = "SILVER",
  GOLD = "GOLD",
}

export type LoyaltyCard = {
  id: string;
  cardNumber: string;
  phone: string | null;
  name: string | null;
  bonusBalance: number;
  totalEarned: number;
  level: LoyaltyCardLevel;
  discount: string;
  createdAt: string;
  updatedAt: string;
};
