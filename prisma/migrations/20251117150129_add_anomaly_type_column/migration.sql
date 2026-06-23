-- CreateEnum
CREATE TYPE "AnomalyType" AS ENUM ('positive', 'negative');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


-- AlterTable
ALTER TABLE "cost_daily_by_service" ADD COLUMN     "anomalyType" "AnomalyType";

-- AlterTable
ALTER TABLE "cost_daily_by_tenant" ADD COLUMN     "anomalyType" "AnomalyType";

-- AlterTable
ALTER TABLE "cost_daily_by_tenant_pred" ADD COLUMN     "anomalyType" "AnomalyType";

-- AlterTable
ALTER TABLE "cost_daily_pred_by_service" ADD COLUMN     "anomalyType" "AnomalyType";

-- AlterTable
ALTER TABLE "resource_level_anomaly" ADD COLUMN     "anomalyType" "AnomalyType";

-- CreateIndex
CREATE INDEX "idx_cost_daily_by_service_integrationid_date_anomalytype" ON "cost_daily_by_service"("integrationId", "date", "anomalyType");

-- CreateIndex
CREATE INDEX "idx_cost_daily_by_tenant_orgid_date_anomalytype" ON "cost_daily_by_tenant"("orgId", "date", "anomalyType");

-- CreateIndex
CREATE INDEX "idx_resource_level_anomaly_integration_date_anomalytype" ON "resource_level_anomaly"("integrationId", "date", "anomalyType");
