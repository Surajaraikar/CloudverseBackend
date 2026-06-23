-- CreateTable
CREATE TABLE IF NOT EXISTS "cloud_provider_driver"."cost_daily_by_service" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "integrationName" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "serviceName" TEXT NOT NULL,
    "date" TIMESTAMP(3) WITHOUT TIME ZONE NOT NULL,
    "actualCost" DOUBLE PRECISION,
    "actualCostInUsd" DOUBLE PRECISION,
    "standardDeviation" DOUBLE PRECISION,
    "lowerControlLimit" DOUBLE PRECISION,
    "upperControlLimit" DOUBLE PRECISION,
    "isAnomaly" BOOLEAN NOT NULL DEFAULT false,
    "sampleSize" INTEGER,
    "average" DOUBLE PRECISION,
    "averageInUsd" DOUBLE PRECISION,
    "forecast" DOUBLE PRECISION,
    "forecastInUsd" DOUBLE PRECISION,
    "impactCost" DOUBLE PRECISION,
    "impactPercent" DOUBLE PRECISION,
    "severity" TEXT,
    "currencyUnit" TEXT,
    "createdAt" TIMESTAMP(3) WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_daily_by_service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_service_orgId_integrationId_serviceName_date_key" ON "cloud_provider_driver"."cost_daily_by_service"("orgId", "integrationId", "serviceName", "date");

-- CreateIndex
CREATE INDEX "cost_daily_by_service_orgId_date_idx" ON "cloud_provider_driver"."cost_daily_by_service"("orgId", "date");

-- CreateIndex  
CREATE INDEX "cost_daily_by_service_integrationId_serviceName_idx" ON "cloud_provider_driver"."cost_daily_by_service"("integrationId", "serviceName");

-- CreateIndex
CREATE INDEX "cost_daily_by_service_orgId_date_isAnomaly_idx" ON "cloud_provider_driver"."cost_daily_by_service"("orgId", "date", "isAnomaly"); 