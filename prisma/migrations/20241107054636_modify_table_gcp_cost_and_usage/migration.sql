/*
  Warnings:

  - The primary key for the `gcp_cost_and_usage` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `gcp_cost_and_usage` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[id,usageStartTime]` on the table `gcp_cost_and_usage` will be added. If there are existing duplicate values, this will fail.
  - Made the column `usageStartTime` on table `gcp_cost_and_usage` required. This step will fail if there are existing NULL values in that column.

*/
-- DropTable
DROP TABLE IF EXISTS "gcp_cost_and_usage";

-- CreateTable
CREATE TABLE "gcp_cost_and_usage" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "integrationId" INTEGER,
    "orgId" INTEGER NOT NULL,
    "billingAccountId" TEXT,
    "serviceId" TEXT,
    "serviceDescription" TEXT,
    "skuId" TEXT,
    "skuDescription" TEXT,
    "usageStartTime" TIMESTAMP(3) NOT NULL,
    "usageEndTime" TIMESTAMP(3),
    "projectId" TEXT,
    "projectNumber" TEXT,
    "projectName" TEXT,
    "projectLabels" JSONB,
    "projectAncestryNumbers" TEXT,
    "projectAncestors" JSONB,
    "labels" JSONB,
    "systemLabels" JSONB,
    "location" TEXT,
    "country" TEXT,
    "region" TEXT,
    "zone" TEXT,
    "resourceName" TEXT,
    "globalResourceName" TEXT,
    "tags" JSONB,
    "effectivePrice" DOUBLE PRECISION,
    "tierStartAmount" DOUBLE PRECISION,
    "priceUnit" TEXT,
    "pricingUnitQuantity" DOUBLE PRECISION,
    "exportTime" TIMESTAMP(3),
    "cost" DOUBLE PRECISION,
    "currency" TEXT,
    "currencyConversionRate" DOUBLE PRECISION,
    "usageAmount" DOUBLE PRECISION,
    "usageUnit" TEXT,
    "amountInPricingUnits" DOUBLE PRECISION,
    "pricingUnit" TEXT,
    "credits" JSONB,
    "invoiceMonth" TEXT,
    "costType" TEXT,
    "adjustmentInfo" JSONB,
    "costAtList" DOUBLE PRECISION,
    "transactionType" TEXT,
    "sellerName" TEXT,
    "subscriptionInstanceId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resourceId" TEXT
) PARTITION BY RANGE ("usageStartTime");

-- CreateIndex
CREATE UNIQUE INDEX "gcp_cost_and_usage_id_usageStartTime_key" ON "gcp_cost_and_usage"("id", "usageStartTime");

-- CreateIndex
CREATE INDEX "gcp_cost_and_usage_billingAccountId_serviceDescription_skuD_idx" ON "gcp_cost_and_usage"("billingAccountId", "serviceDescription", "skuDescription", "usageStartTime", "projectId", "location", "region", "orgId", "integrationId");

-- CreatePartition
CREATE TABLE gcp_cost_and_usage_y2023m01 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-01-01 00:00:00') TO ('2023-02-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m02 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-02-01 00:00:00') TO ('2023-03-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m03 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-03-01 00:00:00') TO ('2023-04-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m04 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-04-01 00:00:00') TO ('2023-05-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m05 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-05-01 00:00:00') TO ('2023-06-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m06 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-06-01 00:00:00') TO ('2023-07-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m07 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-07-01 00:00:00') TO ('2023-08-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m08 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-08-01 00:00:00') TO ('2023-09-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m09 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-09-01 00:00:00') TO ('2023-10-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m10 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-10-01 00:00:00') TO ('2023-11-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m11 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-11-01 00:00:00') TO ('2023-12-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2023m12 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2023-12-01 00:00:00') TO ('2024-01-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m01 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-01-01 00:00:00') TO ('2024-02-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m02 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-02-01 00:00:00') TO ('2024-03-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m03 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-03-01 00:00:00') TO ('2024-04-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m04 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-04-01 00:00:00') TO ('2024-05-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m05 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-05-01 00:00:00') TO ('2024-06-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m06 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-06-01 00:00:00') TO ('2024-07-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m07 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-07-01 00:00:00') TO ('2024-08-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m08 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-08-01 00:00:00') TO ('2024-09-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m09 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-09-01 00:00:00') TO ('2024-10-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m10 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-10-01 00:00:00') TO ('2024-11-01 00:00:00');
CREATE TABLE gcp_cost_and_usage_y2024m11 PARTITION OF gcp_cost_and_usage FOR VALUES FROM ('2024-11-01 00:00:00') TO ('2024-12-01 00:00:00');
-- The next partition will be created by the job with the API from repo cloud-discovery-v2: <host>/api/cost-usage/create-partition
-- Default partition for any dates not covered by the above partitions
CREATE TABLE gcp_cost_and_usage_default PARTITION OF gcp_cost_and_usage DEFAULT;
