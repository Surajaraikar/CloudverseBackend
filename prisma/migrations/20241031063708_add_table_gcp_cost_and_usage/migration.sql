-- CreateTable
CREATE TABLE "gcp_cost_and_usage" (
    "id" TEXT NOT NULL,
    "integrationId" INTEGER,
    "orgId" INTEGER NOT NULL,
    "billingAccountId" TEXT,
    "serviceId" TEXT,
    "serviceDescription" TEXT,
    "skuId" TEXT,
    "skuDescription" TEXT,
    "usageStartTime" TIMESTAMP(3),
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

    CONSTRAINT "gcp_cost_and_usage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "gcp_cost_and_usage_id_key" ON "gcp_cost_and_usage"("id");

-- CreateIndex
CREATE INDEX "gcp_cost_and_usage_billingAccountId_serviceDescription_skuD_idx" ON "gcp_cost_and_usage"("billingAccountId", "serviceDescription", "skuDescription", "usageStartTime", "projectId", "location", "region", "orgId", "integrationId");
