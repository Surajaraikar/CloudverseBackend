-- AlterTable
ALTER TABLE cloud_provider_driver."anomaly_threshold_by_tenant"
ADD COLUMN IF NOT EXISTS "is_custom" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS "threshold_logic" VARCHAR(10) NOT NULL DEFAULT 'OR',
ADD COLUMN IF NOT EXISTS "threshold_percentage" DECIMAL(5,2);

ALTER TABLE cloud_provider_driver."anomaly_threshold_by_tenant"
ALTER COLUMN "threshold_usd" DROP NOT NULL;

