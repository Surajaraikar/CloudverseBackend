-- CreateTable
CREATE TABLE "cost_daily_service_agg" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "serviceName" TEXT NOT NULL,
    "provider" "CloudProvider",
    "date" TIMESTAMP(3) NOT NULL,
    "actualCostInUsd" DOUBLE PRECISION,
    "averageCostInUsd" DOUBLE PRECISION,
    "predictedCostInUsd" DOUBLE PRECISION,
    "lowerControlLimit" DOUBLE PRECISION,
    "upperControlLimit" DOUBLE PRECISION,
    "impactCost" DOUBLE PRECISION,
    "impactPercent" DOUBLE PRECISION,
    "tenantImpactCost" DOUBLE PRECISION,
    "contributionPct" DOUBLE PRECISION,
    "contributionRank" INTEGER,
    "isTopContributor" BOOLEAN NOT NULL DEFAULT false,
    "isAnomaly" BOOLEAN NOT NULL DEFAULT false,
    "anomalyType" "AnomalyType",
    "severity" TEXT,
    "integrationCount" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_daily_service_agg_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_cds_agg_org_date_top" ON "cost_daily_service_agg"("orgId", "date", "isTopContributor");

-- CreateIndex
CREATE INDEX "idx_cds_agg_org_date_anomaly" ON "cost_daily_service_agg"("orgId", "date", "isAnomaly");

-- CreateIndex
CREATE INDEX "idx_cds_agg_org_date_rank" ON "cost_daily_service_agg"("orgId", "date", "contributionRank");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_service_agg_orgId_serviceName_date_key" ON "cost_daily_service_agg"("orgId", "serviceName", "date");
