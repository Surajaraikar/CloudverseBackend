/*
  Warnings:

  - You are about to drop the column `endDate` on the `cost_monthly_by_integration` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `cost_monthly_by_integration` table. All the data in the column will be lost.
  - You are about to drop the column `weekOfYear` on the `cost_monthly_by_integration` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `cost_monthly_by_integration` table. All the data in the column will be lost.
  - Added the required column `date` to the `cost_monthly_by_integration` table without a default value. This is not possible if the table is not empty.
  - Added the required column `integrationName` to the `cost_monthly_by_integration` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cost_monthly_by_integration" DROP COLUMN "endDate",
DROP COLUMN "startDate",
DROP COLUMN "weekOfYear",
DROP COLUMN "year",
ADD COLUMN     "date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "integrationName" TEXT NOT NULL;
