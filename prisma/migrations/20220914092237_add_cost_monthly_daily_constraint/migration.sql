/*
  Warnings:

  - A unique constraint covering the columns `[jobInfoId,cloudId,startDate]` on the table `cost_daily` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,cloudId,date]` on the table `cost_monthly` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_jobInfoId_cloudId_startDate_key" ON "cost_daily"("jobInfoId", "cloudId", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_jobInfoId_cloudId_date_key" ON "cost_monthly"("jobInfoId", "cloudId", "date");
