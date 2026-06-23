-- AlterTable: add usage-related columns to cost_daily_by_service
ALTER TABLE "cloud_provider_driver"."cost_daily_by_service"
ADD COLUMN IF NOT EXISTS "usageQuantity" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "usageUnit" TEXT,
ADD COLUMN IF NOT EXISTS "averageUsage" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "usageImpact" DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS "usageImpactPercent" DOUBLE PRECISION; 