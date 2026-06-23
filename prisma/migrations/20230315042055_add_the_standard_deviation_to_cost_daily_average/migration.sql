/*
  Warnings:

  - You are about to drop the column `cloudId` on the `cost_daily_average` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "cost_daily_average" DROP COLUMN "cloudId",
ADD COLUMN     "standardDeviation" DOUBLE PRECISION;
