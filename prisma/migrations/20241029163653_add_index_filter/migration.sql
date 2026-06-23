/*
  Warnings:

  - A unique constraint covering the columns `[orgId,regionCode,provider]` on the table `filter_region` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "filter_region_orgId_regionCode_provider_key" ON "filter_region"("orgId", "regionCode", "provider");

-- CreateIndex
CREATE INDEX "filter_service_orgId_serviceCode_provider_index" ON "filter_service"("orgId", "serviceCode", "provider");

-- RenameIndex
ALTER INDEX "cost_tag_integrationId_date_index" RENAME TO "databricks_cost_and_usage_integrationId_date_index";
