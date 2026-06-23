/*
  Warnings:

  - A unique constraint covering the columns `[integrationId,date,type,resourceDrilldownType]` on the table `statistic_daily` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
ALTER TYPE "StatisticalTypeEnum" ADD VALUE 'DRILLDOWN_COUNT';

-- DropIndex
DROP INDEX "statistic_daily_integrationId_date_type_key";

-- AlterTable
ALTER TABLE "statistic_daily" ADD COLUMN     "resourceDrilldownType" TEXT DEFAULT 'NONE';

-- CreateIndex
CREATE UNIQUE INDEX "statistic_daily_integrationId_date_type_resourceDrilldownTy_key" ON "statistic_daily"("integrationId", "date", "type", "resourceDrilldownType");
