/*
  Warnings:

  - A unique constraint covering the columns `[date,integrationId,service,resourceId]` on the table `aws_resource_tag` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "aws_resource_tag_date_integrationId_service_resourceId_regi_key";

-- AlterTable
ALTER TABLE "aws_resource_tag" ALTER COLUMN "usageQuantity" SET DATA TYPE DOUBLE PRECISION;

-- CreateIndex
CREATE UNIQUE INDEX "aws_resource_tag_date_integrationId_service_resourceId_key" ON "aws_resource_tag"("date", "integrationId", "service", "resourceId");
