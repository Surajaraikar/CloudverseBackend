-- Add org/provider/identity columns for integration-free anomalies
ALTER TABLE cloud_provider_driver.resource_level_anomaly
  ADD COLUMN IF NOT EXISTS "orgId" INTEGER,
  ADD COLUMN IF NOT EXISTS provider "CloudProvider",
  ADD COLUMN IF NOT EXISTS identity TEXT;

-- integrationId is no longer required
ALTER TABLE cloud_provider_driver.resource_level_anomaly
  ALTER COLUMN "integrationId" DROP NOT NULL;

-- Drop FK to integration (no longer required)
ALTER TABLE cloud_provider_driver.resource_level_anomaly
  DROP CONSTRAINT IF EXISTS "resource_level_anomaly_integrationId_fkey";


-- Drop integrationId-based indexes/unique constraints
DROP INDEX IF EXISTS "idx_resource_level_anomaly_integration_date";
DROP INDEX IF EXISTS "idx_resource_level_anomaly_integration_date_severity";
DROP INDEX IF EXISTS "idx_resource_level_anomaly_integration_service";
DROP INDEX IF EXISTS "idx_resource_level_anomaly_integration_date_anomalytype";
DROP INDEX IF EXISTS "resource_level_anomaly_integrationId_resourceId_serviceName_key";
DROP INDEX IF EXISTS "resource_level_anomaly_integrationId_resourceId_serviceName_date_key";


-- New unique constraint + indexes for org/provider/identity
CREATE UNIQUE INDEX "resource_level_anomaly_org_provider_identity_resource_service_date_key"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, identity, "resourceId", "serviceName", date);

CREATE INDEX "idx_resource_level_anomaly_org_date"
  ON cloud_provider_driver.resource_level_anomaly("orgId", date);

CREATE INDEX "idx_resource_level_anomaly_org_provider_date"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, date);

CREATE INDEX "idx_resource_level_anomaly_org_provider_date_severity"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, date, severity);

CREATE INDEX "idx_resource_level_anomaly_org_provider_date_anomalytype"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, date, "anomalyType");

CREATE INDEX "idx_resource_level_anomaly_org_provider_service"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, "serviceName");

CREATE INDEX "idx_resource_level_anomaly_org_provider_identity_date"
  ON cloud_provider_driver.resource_level_anomaly("orgId", provider, identity, date);
