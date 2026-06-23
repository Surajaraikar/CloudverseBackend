/*
  Warnings:

  - You are about to drop the column `regionId` on the `cost_daily_by_region` table. All the data in the column will be lost.
  - Added the required column `regionName` to the `cost_daily_by_region` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cost_daily_by_region" DROP COLUMN "regionId",
ADD COLUMN     "regionName" TEXT NOT NULL;
