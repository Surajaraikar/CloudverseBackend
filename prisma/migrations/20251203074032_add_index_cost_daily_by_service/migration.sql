-- CreateIndex
CREATE INDEX "idx_cdbs_status_lookup" ON "cost_daily_by_service"("integrationId", "date", "serviceName", "statusUpdatedAt" DESC);

-- CreateIndex
CREATE INDEX "idx_cdbs_usageunit_lookup" ON "cost_daily_by_service"("integrationId", "date", "serviceName", "usageUnit", "actualCostInUsd");

-- CreateIndex
CREATE INDEX "idx_cdbs_aiinsights_lookup" ON "cost_daily_by_service"("integrationId", "date", "serviceName");

-- CreateIndex
CREATE INDEX "idx_cdbs_anomaly_filter" ON "cost_daily_by_service"("integrationId", "date", "isAnomaly", "impactCost", "averageInUsd");

-- CreateIndex
CREATE INDEX  "idx_cdbs_servicename_lower" ON "cloud_provider_driver"."cost_daily_by_service"("integrationId", "date", LOWER("serviceName"));