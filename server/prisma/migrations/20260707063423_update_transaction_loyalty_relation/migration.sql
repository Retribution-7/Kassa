/*
  Warnings:

  - You are about to drop the column `loyaltyId` on the `Transaction` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Transaction" DROP CONSTRAINT "Transaction_loyaltyId_fkey";

-- AlterTable
ALTER TABLE "Transaction" DROP COLUMN "loyaltyId",
ADD COLUMN     "loyaltyCardNumber" TEXT;

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_loyaltyCardNumber_fkey" FOREIGN KEY ("loyaltyCardNumber") REFERENCES "LoyaltyCard"("cardNumber") ON DELETE SET NULL ON UPDATE CASCADE;
