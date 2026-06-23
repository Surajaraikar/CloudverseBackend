/*
  Warnings:

  - You are about to drop the column `value` on the `cost_daily_average` table. All the data in the column will be lost.
  - You are about to drop the column `valueInUsd` on the `cost_daily_average` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "cost_daily_average" DROP COLUMN "value",
DROP COLUMN "valueInUsd",
ADD COLUMN     "average" DOUBLE PRECISION,
ADD COLUMN     "averageInUsd" DOUBLE PRECISION;
