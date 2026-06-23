/*
  Warnings:

  - You are about to drop the column `date` on the `cost_service_status_history` table. All the data in the column will be lost.
  - You are about to drop the column `integrationId` on the `cost_service_status_history` table. All the data in the column will be lost.
  - You are about to drop the column `serviceName` on the `cost_service_status_history` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "cost_service_status_history" DROP CONSTRAINT IF EXISTS "cost_service_status_history_costDailyByServiceId_fkey";

-- DropForeignKey
ALTER TABLE "cost_service_status_history" DROP CONSTRAINT IF EXISTS "cost_service_status_history_integrationId_fkey";

-- DropIndex
DROP INDEX IF EXISTS "cost_service_status_history_costDailyByServiceId_idx";

-- DropIndex
DROP INDEX IF EXISTS "cost_service_status_history_integrationId_date_idx";

-- DropIndex
DROP INDEX IF EXISTS "cost_service_status_history_integrationId_idx";

-- AlterTable
ALTER TABLE "cost_service_status_history" DROP COLUMN "date",
DROP COLUMN "integrationId",
DROP COLUMN "serviceName";

-- CreateIndex
CREATE INDEX "idx_cssh_cdbs_createdAt" ON "cost_service_status_history"("costDailyByServiceId", "createdAt");

-- AddForeignKey
ALTER TABLE "cost_service_status_history" ADD CONSTRAINT "cost_service_status_history_costDailyByServiceId_fkey" FOREIGN KEY ("costDailyByServiceId") REFERENCES "cost_daily_by_service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
