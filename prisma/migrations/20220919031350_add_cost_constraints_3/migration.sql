/*
  Warnings:

  - A unique constraint covering the columns `[jobInfoId,cloudId,startDate]` on the table `cost_quarterly` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,department,startDate]` on the table `cost_weekly_by_department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,regionName,startDate]` on the table `cost_weekly_by_region` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,resourceTypeName,startDate]` on the table `cost_weekly_by_resource_type` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[jobInfoId,zoneId,startDate]` on the table `cost_weekly_by_zone` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "cost_quarterly_jobInfoId_cloudId_startDate_key" ON "cost_quarterly"("jobInfoId", "cloudId", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_by_department_jobInfoId_department_startDate_key" ON "cost_weekly_by_department"("jobInfoId", "department", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_by_region_jobInfoId_regionName_startDate_key" ON "cost_weekly_by_region"("jobInfoId", "regionName", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_by_resource_type_jobInfoId_resourceTypeName_sta_key" ON "cost_weekly_by_resource_type"("jobInfoId", "resourceTypeName", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_by_zone_jobInfoId_zoneId_startDate_key" ON "cost_weekly_by_zone"("jobInfoId", "zoneId", "startDate");
