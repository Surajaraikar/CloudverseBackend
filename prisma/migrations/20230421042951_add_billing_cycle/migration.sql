/*
  Warnings:

  - Added the required column `billingCycle` to the `cost_billing` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cost_billing" ADD COLUMN     "billingCycle" TEXT NOT NULL;
