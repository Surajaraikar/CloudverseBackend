/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `aws_cost_and_usage` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[identity_line_item_id,line_item_usage_start_date]` on the table `aws_cost_and_usage` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "aws_cost_and_usage_id_key";

-- DropIndex
DROP INDEX "aws_cost_and_usage_orgId_pullFromIntegrationId_idx";

-- AlterTable
ALTER TABLE "aws_cost_and_usage" ADD CONSTRAINT "aws_cost_and_usage_pkey" PRIMARY KEY ("id", "line_item_usage_start_date");

-- AlterTable
ALTER TABLE "sku_platform_recommendation" ADD COLUMN     "resourceId" TEXT;

-- AlterTable
ALTER TABLE "sku_provider_recommendation" ADD COLUMN     "resourceId" TEXT;

-- AlterTable
ALTER TABLE "sku_region_recommendation" ADD COLUMN     "resourceId" TEXT;

-- Note: Unique constraint on id is not needed since id is part of composite primary key

-- CreateIndex
CREATE INDEX "idx_AwsCostAndUsage_orgId" ON "aws_cost_and_usage"("orgId");

-- CreateIndex
CREATE UNIQUE INDEX "aws_cost_and_usage_identity_line_item_id_line_item_usage_st_key" ON "aws_cost_and_usage"("identity_line_item_id", "line_item_usage_start_date");

-- CreateIndex
CREATE INDEX "databricks_cost_and_usage_integrationId_date_index" ON "databricks_cost_and_usage"("integrationId", "date");

-- RenameIndex
ALTER INDEX "reserved_instance_type_mapping_name_year_provider_regionId_plat" RENAME TO "reserved_instance_type_mapping_name_year_provider_regionid_plat";
