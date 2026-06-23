-- Add identityName for display-friendly account names
ALTER TABLE cloud_provider_driver.cost_daily_by_service
  ADD COLUMN IF NOT EXISTS "identityName" TEXT;

ALTER TABLE cloud_provider_driver.resource_level_anomaly
  ADD COLUMN IF NOT EXISTS "identityName" TEXT;
