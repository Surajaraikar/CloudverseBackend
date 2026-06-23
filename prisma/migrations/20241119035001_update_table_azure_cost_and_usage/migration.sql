/*
  Warnings:

  - Added the required column `pullFromIntegrationId` to the `azure_cost_and_usage` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
DROP TABLE IF EXISTS "azure_cost_and_usage";

-- CreateTable
CREATE TABLE "azure_cost_and_usage" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "pullFromIntegrationId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "orgId" INTEGER NOT NULL,
    "invoiceSectionName" TEXT,
    "accountName" TEXT,
    "accountOwnerId" TEXT,
    "subscriptionId" TEXT,
    "subscriptionName" TEXT,
    "resourceGroup" TEXT,
    "resourceLocation" TEXT,
    "date" TIMESTAMP(3) NOT NULL,
    "productName" TEXT,
    "meterCategory" TEXT,
    "meterSubCategory" TEXT,
    "meterId" TEXT,
    "meterName" TEXT,
    "meterRegion" TEXT,
    "unitOfMeasure" TEXT,
    "quantity" DOUBLE PRECISION,
    "effectivePrice" DOUBLE PRECISION,
    "costInBillingCurrency" DOUBLE PRECISION,
    "costCenter" TEXT,
    "consumedService" TEXT,
    "resourceId" TEXT,
    "tags" JSONB,
    "offerId" TEXT,
    "additionalInfo" TEXT,
    "serviceInfo1" TEXT,
    "serviceInfo2" TEXT,
    "resourceName" TEXT,
    "reservationId" TEXT,
    "reservationName" TEXT,
    "unitPrice" DOUBLE PRECISION,
    "productOrderId" TEXT,
    "productOrderName" TEXT,
    "term" TEXT,
    "publisherType" TEXT,
    "publisherName" TEXT,
    "chargeType" TEXT,
    "frequency" TEXT,
    "pricingModel" TEXT,
    "availabilityZone" TEXT,
    "billingAccountId" TEXT,
    "billingAccountName" TEXT,
    "billingCurrencyCode" TEXT,
    "billingPeriodStartDate" TIMESTAMP(3),
    "billingPeriodEndDate" TIMESTAMP(3),
    "billingProfileId" TEXT,
    "billingProfileName" TEXT,
    "invoiceSectionId" TEXT,
    "isAzureCreditEligible" BOOLEAN,
    "partNumber" TEXT,
    "payGPrice" DOUBLE PRECISION,
    "planName" TEXT,
    "serviceFamily" TEXT,
    "costAllocationRuleName" TEXT,
    "benefitId" TEXT,
    "benefitName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
) PARTITION BY RANGE ("date");

-- CreateIndex
CREATE UNIQUE INDEX "azure_cost_and_usage_id_date_key" ON "azure_cost_and_usage"("id", "date");

-- CreateIndex
CREATE INDEX "azure_cost_and_usage_date_subscriptionId_orgId_resourceGrou_idx" ON "azure_cost_and_usage"("date", "subscriptionId", "orgId", "resourceGroup", "meterCategory");

-- CreatePartition
CREATE TABLE azure_cost_and_usage_y2023m01 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-01-01 00:00:00') TO ('2023-02-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m02 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-02-01 00:00:00') TO ('2023-03-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m03 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-03-01 00:00:00') TO ('2023-04-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m04 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-04-01 00:00:00') TO ('2023-05-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m05 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-05-01 00:00:00') TO ('2023-06-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m06 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-06-01 00:00:00') TO ('2023-07-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m07 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-07-01 00:00:00') TO ('2023-08-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m08 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-08-01 00:00:00') TO ('2023-09-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m09 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-09-01 00:00:00') TO ('2023-10-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m10 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-10-01 00:00:00') TO ('2023-11-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m11 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-11-01 00:00:00') TO ('2023-12-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2023m12 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2023-12-01 00:00:00') TO ('2024-01-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m01 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-01-01 00:00:00') TO ('2024-02-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m02 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-02-01 00:00:00') TO ('2024-03-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m03 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-03-01 00:00:00') TO ('2024-04-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m04 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-04-01 00:00:00') TO ('2024-05-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m05 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-05-01 00:00:00') TO ('2024-06-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m06 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-06-01 00:00:00') TO ('2024-07-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m07 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-07-01 00:00:00') TO ('2024-08-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m08 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-08-01 00:00:00') TO ('2024-09-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m09 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-09-01 00:00:00') TO ('2024-10-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m10 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-10-01 00:00:00') TO ('2024-11-01 00:00:00');
CREATE TABLE azure_cost_and_usage_y2024m11 PARTITION OF azure_cost_and_usage FOR VALUES FROM ('2024-11-01 00:00:00') TO ('2024-12-01 00:00:00');
-- The next partition will be created by the job with the API from repo cloud-discovery-v2: <host>/api/cost-usage/create-azure-partition
-- Default partition for any dates not covered by the above partitions
CREATE TABLE azure_cost_and_usage_default PARTITION OF azure_cost_and_usage DEFAULT;
