/*
  Warnings:

  - The `level` column on the `LoyaltyCard` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `status` column on the `Transaction` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "TransactionStatus" AS ENUM ('COMPLETED', 'PENDING', 'FAILED');

-- CreateEnum
CREATE TYPE "LoyaltyLevel" AS ENUM ('BASIC', 'SILVER', 'GOLD');

-- AlterTable
ALTER TABLE "LoyaltyCard" DROP COLUMN "level",
ADD COLUMN     "level" "LoyaltyLevel" NOT NULL DEFAULT 'BASIC';

-- AlterTable
ALTER TABLE "Transaction" DROP COLUMN "status",
ADD COLUMN     "status" "TransactionStatus" NOT NULL DEFAULT 'PENDING';
