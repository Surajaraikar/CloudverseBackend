/*
  Warnings:

  - A unique constraint covering the columns `[date,integrationId,service,resourceId,billingEntity,chargeType]` on the table `aws_resource_tag` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "aws_resource_tag_date_integrationId_service_resourceId_key";

-- AlterTable
ALTER TABLE "aws_resource_tag" ADD COLUMN     "billingEntity" TEXT,
ADD COLUMN     "chargeType" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "aws_resource_tag_date_integrationId_service_resourceId_bill_key" ON "aws_resource_tag"("date", "integrationId", "service", "resourceId", "billingEntity", "chargeType");
