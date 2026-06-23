-- CreateTable
CREATE TABLE IF NOT EXISTS cloud_provider_driver.resource_level_anomaly (
  id SERIAL PRIMARY KEY,
  "orgId" INTEGER NOT NULL,
  "integrationId" INTEGER NOT NULL,
  "integrationName" TEXT NOT NULL,
  provider TEXT NOT NULL,
  "serviceName" TEXT NOT NULL,

  -- Resource identification
  "resourceId" TEXT NOT NULL,
  "resourceName" TEXT,
  "resourceCategory" TEXT,
  region TEXT,
  zone TEXT,
  "resourceGroup" TEXT,

  -- Pricing model
  "pricingModel" TEXT,

  -- Cost/Usage information
  date DATE NOT NULL,
  "actualCost" DOUBLE PRECISION,
  "actualCostInUsd" DOUBLE PRECISION,
  "currencyUnit" TEXT,
  "usageQuantity" DOUBLE PRECISION,
  "usageUnit" TEXT,

  -- Calculated metrics
  "standardDeviation" DOUBLE PRECISION,
  "averageInUsd" DOUBLE PRECISION,
  "averageUsage" DOUBLE PRECISION,
  "forecast" DOUBLE PRECISION,
  "impactCost" DOUBLE PRECISION,
  "impactPercent" DOUBLE PRECISION,
  "usageImpact" DOUBLE PRECISION,
  "usageImpactPercent" DOUBLE PRECISION,
  "severity" TEXT,

  -- Additional metadata
  "productFamily" TEXT,
  "usageType" TEXT,
  tags JSONB,

  -- Timestamps
  "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

  -- Constraints
  UNIQUE("orgId", "integrationId", "resourceId", "serviceName", date)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_resource_level_anomaly_integration_date 
  ON cloud_provider_driver.resource_level_anomaly("integrationId", date);

CREATE INDEX IF NOT EXISTS idx_resource_level_anomaly_org_date_anomaly 
  ON cloud_provider_driver.resource_level_anomaly("orgId", date, "severity");

CREATE INDEX IF NOT EXISTS idx_resource_level_anomaly_resource_service 
  ON cloud_provider_driver.resource_level_anomaly("resourceId", "serviceName");

CREATE INDEX IF NOT EXISTS idx_resource_level_anomaly_provider_service 
  ON cloud_provider_driver.resource_level_anomaly(provider, "serviceName");

CREATE INDEX IF NOT EXISTS idx_resource_level_anomaly_pricing_model 
  ON cloud_provider_driver.resource_level_anomaly("pricingModel"); 