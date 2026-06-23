/*
  Warnings:

  - A unique constraint covering the columns `[orgId,date]` on the table `azure_reservation_coverage_daily` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "azure_reservation_coverage_daily_orgId_date_key" ON "azure_reservation_coverage_daily"("orgId", "date");
