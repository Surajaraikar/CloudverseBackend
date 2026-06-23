/*
  Warnings:

  - A unique constraint covering the columns `[jobInfoId,cloudId,startDate]` on the table `cost_weekly` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_jobInfoId_cloudId_startDate_key" ON "cost_weekly"("jobInfoId", "cloudId", "startDate");
