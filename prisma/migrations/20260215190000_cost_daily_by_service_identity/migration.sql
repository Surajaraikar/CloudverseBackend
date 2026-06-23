-- Add org/provider/identity columns for hybrid (identity-based) service usage
ALTER TABLE cloud_provider_driver.cost_daily_by_service
  ADD COLUMN IF NOT EXISTS "orgId" INTEGER,
  ADD COLUMN IF NOT EXISTS provider cloud_provider_driver."CloudProvider",
  ADD COLUMN IF NOT EXISTS identity TEXT;

-- integrationId is no longer required for identity-based rows
ALTER TABLE cloud_provider_driver.cost_daily_by_service
  ALTER COLUMN "integrationId" DROP NOT NULL;

-- New unique key for identity-based rows
CREATE UNIQUE INDEX IF NOT EXISTS "cost_daily_by_service_org_provider_identity_service_date_key"
  ON cloud_provider_driver.cost_daily_by_service("orgId", provider, identity, "serviceName", date);

-- Helpful indexes for identity-based queries
CREATE INDEX IF NOT EXISTS "idx_cdbs_org_provider_identity_date"
  ON cloud_provider_driver.cost_daily_by_service("orgId", provider, identity, date);

CREATE INDEX IF NOT EXISTS "idx_cdbs_org_provider_date"
  ON cloud_provider_driver.cost_daily_by_service("orgId", provider, date);
