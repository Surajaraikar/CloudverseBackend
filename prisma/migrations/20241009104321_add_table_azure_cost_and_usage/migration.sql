-- CreateTable
CREATE TABLE "azure_cost_and_usage" (
    "id" TEXT NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "invoiceSectionName" TEXT,
    "accountName" TEXT,
    "accountOwnerId" TEXT,
    "subscriptionId" TEXT,
    "subscriptionName" TEXT,
    "resourceGroup" TEXT,
    "resourceLocation" TEXT,
    "date" TIMESTAMP(3),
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
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "azure_cost_and_usage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "azure_cost_and_usage_id_key" ON "azure_cost_and_usage"("id");

-- CreateIndex
CREATE INDEX "azure_cost_and_usage_date_integrationId_orgId_resourceGroup_idx" ON "azure_cost_and_usage"("date", "integrationId", "orgId", "resourceGroup", "meterCategory");

-- AddForeignKey
ALTER TABLE "azure_cost_and_usage" ADD CONSTRAINT "azure_cost_and_usage_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
