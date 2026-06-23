/*
  Warnings:

  - A unique constraint covering the columns `[orgId,serviceCode,provider]` on the table `filter_service` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "filter_service_orgId_serviceCode_provider_index";

-- CreateIndex
CREATE UNIQUE INDEX "filter_service_orgId_serviceCode_provider_key" ON "filter_service"("orgId", "serviceCode", "provider");
