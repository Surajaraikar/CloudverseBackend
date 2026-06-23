/*
  Warnings:

  - You are about to drop the column `amountInUsd` on the `credit_discount_config` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "credit_discount_config" DROP COLUMN "amountInUsd",
ADD COLUMN     "amount" DOUBLE PRECISION,
ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'COST_SHARE';
