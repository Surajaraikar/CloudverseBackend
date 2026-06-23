-- AlterTable
ALTER TABLE cloud_provider_driver."cost_daily_pred_by_service"
ADD COLUMN IF NOT EXISTS "lowerControlLimit" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "upperControlLimit" DOUBLE PRECISION;

