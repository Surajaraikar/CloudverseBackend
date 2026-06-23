-- CreateIndex
CREATE INDEX "IDX_JobInfoId_CloudId_Type_Datetime_IsDeleted" ON "resource_metrics_hourly"("jobInfoId", "cloudId", "type", "datetime", "isDeleted");
