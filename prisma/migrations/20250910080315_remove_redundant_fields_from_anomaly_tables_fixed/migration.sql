/*
  Warnings:

  - You are about to drop the column `integrationName` on the `cost_daily_by_service` table. All the data in the column will be lost.
  - You are about to drop the column `orgId` on the `cost_daily_by_service` table. All the data in the column will be lost.
  - You are about to drop the column `provider` on the `cost_daily_by_service` table. All the data in the column will be lost.
  - You are about to drop the column `orgId` on the `cost_service_status_history` table. All the data in the column will be lost.
  - You are about to drop the column `integrationName` on the `resource_level_anomaly` table. All the data in the column will be lost.
  - You are about to drop the column `orgId` on the `resource_level_anomaly` table. All the data in the column will be lost.
  - You are about to drop the column `provider` on the `resource_level_anomaly` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[integrationId,serviceName,date]` on the table `cost_daily_by_service` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[integrationId,resourceId,serviceName,date]` on the table `resource_level_anomaly` will be added. If there are existing duplicate values, this will fail.

*/

ALTER TABLE "cost_daily_by_service" DROP CONSTRAINT IF EXISTS "cost_daily_by_service_orgId_integrationId_serviceName_date_key";
ALTER TABLE "resource_level_anomaly" DROP CONSTRAINT IF EXISTS "resource_level_anomaly_orgId_integrationId_resourceId_servi_key";

DROP INDEX IF EXISTS "cost_daily_by_service_orgId_date_idx";
DROP INDEX IF EXISTS "cost_daily_by_service_orgId_date_isAnomaly_idx";
DROP INDEX IF EXISTS "cost_daily_by_service_orgId_date_status_idx";
DROP INDEX IF EXISTS "cost_service_status_history_orgId_date_idx";
DROP INDEX IF EXISTS "idx_resource_level_anomaly_org_date_anomaly";
DROP INDEX IF EXISTS "idx_resource_level_anomaly_provider_service";
DROP INDEX IF EXISTS "resource_level_anomaly_orgId_integrationId_resourceId_servi_key";

ALTER TABLE "cost_daily_by_service" DROP COLUMN IF EXISTS "integrationName",
DROP COLUMN IF EXISTS "orgId",
DROP COLUMN IF EXISTS "provider";

ALTER TABLE "cost_service_status_history" DROP COLUMN IF EXISTS "orgId";

ALTER TABLE "resource_level_anomaly" DROP COLUMN IF EXISTS "integrationName",
DROP COLUMN IF EXISTS "orgId",
DROP COLUMN IF EXISTS "provider";

CREATE INDEX "cost_daily_by_service_integrationId_date_idx" ON "cost_daily_by_service"("integrationId", "date");
CREATE INDEX "cost_daily_by_service_integrationId_date_isAnomaly_idx" ON "cost_daily_by_service"("integrationId", "date", "isAnomaly");
CREATE INDEX "cost_daily_by_service_integrationId_date_status_idx" ON "cost_daily_by_service"("integrationId", "date", "status");
CREATE INDEX "cost_service_status_history_integrationId_date_idx" ON "cost_service_status_history"("integrationId", "date");
CREATE INDEX "idx_resource_level_anomaly_integration_date_severity" ON "resource_level_anomaly"("integrationId", "date", "severity");
CREATE INDEX "idx_resource_level_anomaly_integration_service" ON "resource_level_anomaly"("integrationId", "serviceName");

CREATE UNIQUE INDEX "cost_daily_by_service_integrationId_serviceName_date_key" ON "cost_daily_by_service"("integrationId", "serviceName", "date");
CREATE UNIQUE INDEX "resource_level_anomaly_integrationId_resourceId_serviceName_key" ON "resource_level_anomaly"("integrationId", "resourceId", "serviceName", "date");

ALTER TABLE "resource_level_anomaly" ADD CONSTRAINT "resource_level_anomaly_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
