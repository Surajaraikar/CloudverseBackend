-- CreateIndex
CREATE INDEX "idx_cost_daily_by_service_orgid_date_isanomaly_impact" ON "cost_daily_by_service"("integrationId", "date", "isAnomaly", "impactCost");

-- CreateIndex
CREATE INDEX "idx_cost_daily_by_service_integrationid_servicename_date_status" ON "cost_daily_by_service"("integrationId", "serviceName", "date", "status");

-- CreateIndex
CREATE INDEX "idx_cost_daily_by_tenant_orgid_date_isanomaly" ON "cost_daily_by_tenant"("orgId", "date", "isAnomaly");

-- CreateIndex
CREATE INDEX "idx_cost_daily_by_tenant_orgid_date_actualcost" ON "cost_daily_by_tenant"("orgId", "date", "actualCostInUsd");

-- CreateIndex
CREATE INDEX "idx_integration_orgid" ON "integration"("orgId");
