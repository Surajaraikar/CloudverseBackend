/*
  Warnings:

  - A unique constraint covering the columns `[resourceDataId,commonServiceId,date]` on the table `snapshot_common_service` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "snapshot_common_service_resourceDataId_commonServiceId_key";

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_resourceDataId_commonServiceId_date_key" ON "snapshot_common_service"("resourceDataId", "commonServiceId", "date");
