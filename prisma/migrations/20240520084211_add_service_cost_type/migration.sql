/*
  Warnings:

  - A unique constraint covering the columns `[integrationId,date,serviceName,type]` on the table `cost_service` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "cost_service_integrationId_date_serviceName_key";

-- AlterTable
ALTER TABLE "cost_service" ADD COLUMN     "type" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "cost_service_integrationId_date_serviceName_type_key" ON "cost_service"("integrationId", "date", "serviceName", "type");
