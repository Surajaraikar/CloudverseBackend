/*
  Warnings:

  - A unique constraint covering the columns `[regionId,provider]` on the table `region_mapping` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "region_mapping_regionId_provider_key" ON "region_mapping"("regionId", "provider");
