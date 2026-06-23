/*
  Warnings:

  - Made the column `createdAt` on table `resource_level_anomaly` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updatedAt` on table `resource_level_anomaly` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "cost_daily_by_service" ADD COLUMN     "aiInsights" JSONB,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'NEW',
ADD COLUMN     "statusReason" TEXT,
ADD COLUMN     "statusUpdatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "resource_level_anomaly" ALTER COLUMN "createdAt" SET NOT NULL,
ALTER COLUMN "updatedAt" SET NOT NULL;

-- CreateTable
CREATE TABLE "cost_service_status_history" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "serviceName" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "costDailyByServiceId" INTEGER NOT NULL,
    "oldStatus" TEXT NOT NULL,
    "newStatus" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "actorUserId" INTEGER NOT NULL,
    "actorUserName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_service_status_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cost_service_status_history_orgId_date_idx" ON "cost_service_status_history"("orgId", "date");

-- CreateIndex
CREATE INDEX "cost_service_status_history_integrationId_idx" ON "cost_service_status_history"("integrationId");

-- CreateIndex
CREATE INDEX "cost_service_status_history_costDailyByServiceId_idx" ON "cost_service_status_history"("costDailyByServiceId");

-- CreateIndex
CREATE INDEX "cost_daily_by_service_orgId_date_status_idx" ON "cost_daily_by_service"("orgId", "date", "status");
