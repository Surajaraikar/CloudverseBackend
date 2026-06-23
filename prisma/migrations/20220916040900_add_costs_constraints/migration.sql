/*
  Warnings:

  - A unique constraint covering the columns `[jobInfoId,department,startDate]` on the table `cost_daily_by_department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,regionName,startDate]` on the table `cost_daily_by_region` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,resourceTypeName,startDate]` on the table `cost_daily_by_resource_type` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,zoneId,startDate]` on the table `cost_daily_by_zone` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,department,date]` on the table `cost_monthly_by_department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,integrationId,date]` on the table `cost_monthly_by_integration` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,regionName,date]` on the table `cost_monthly_by_region` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,resourceTypeName,date]` on the table `cost_monthly_by_resource_type` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,zoneId,date]` on the table `cost_monthly_by_zone` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_department_jobInfoId_department_startDate_key" ON "cost_daily_by_department"("jobInfoId", "department", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_region_jobInfoId_regionName_startDate_key" ON "cost_daily_by_region"("jobInfoId", "regionName", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_resource_type_jobInfoId_resourceTypeName_star_key" ON "cost_daily_by_resource_type"("jobInfoId", "resourceTypeName", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_zone_jobInfoId_zoneId_startDate_key" ON "cost_daily_by_zone"("jobInfoId", "zoneId", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_department_jobInfoId_department_date_key" ON "cost_monthly_by_department"("jobInfoId", "department", "date");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_integration_jobInfoId_integrationId_date_key" ON "cost_monthly_by_integration"("jobInfoId", "integrationId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_region_jobInfoId_regionName_date_key" ON "cost_monthly_by_region"("jobInfoId", "regionName", "date");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_resource_type_jobInfoId_resourceTypeName_da_key" ON "cost_monthly_by_resource_type"("jobInfoId", "resourceTypeName", "date");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_zone_jobInfoId_zoneId_date_key" ON "cost_monthly_by_zone"("jobInfoId", "zoneId", "date");
