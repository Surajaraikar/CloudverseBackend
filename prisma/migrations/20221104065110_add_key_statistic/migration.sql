/*
  Warnings:

  - A unique constraint covering the columns `[jobInfoId,date,type]` on the table `statistic_daily` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "statistic_daily_jobInfoId_date_type_key" ON "statistic_daily"("jobInfoId", "date", "type");
