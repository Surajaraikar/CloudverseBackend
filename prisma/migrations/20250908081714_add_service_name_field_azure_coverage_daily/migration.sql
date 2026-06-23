/*
  Warnings:

  - A unique constraint covering the columns `[orgId,date,serviceName]` on the table `azure_reservation_coverage_daily` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `serviceName` to the `azure_reservation_coverage_daily` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "azure_reservation_coverage_daily_orgId_date_key";

-- AlterTable
ALTER TABLE "azure_reservation_coverage_daily" ADD COLUMN     "serviceName" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "azure_reservation_coverage_daily_orgId_date_serviceName_key" ON "azure_reservation_coverage_daily"("orgId", "date", "serviceName");
