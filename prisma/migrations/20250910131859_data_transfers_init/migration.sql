-- CreateTable
CREATE TABLE "data_transfers" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "provider" TEXT NOT NULL,
    "accountId" TEXT,
    "sourceRegion" TEXT,
    "destinationRegion" TEXT,
    "sourceAvailabilityZone" TEXT,
    "destinationAvailabilityZone" TEXT,
    "sourceServiceCode" TEXT,
    "destinationServiceCode" TEXT,
    "transferType" TEXT,
    "transferCategory" TEXT,
    "usageType" TEXT,
    "usageVolume" DECIMAL(65,30),
    "volumeUnit" TEXT,
    "unitRate" DECIMAL(65,30),
    "costAmount" DECIMAL(65,30) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "billingPeriodStart" TIMESTAMP(3),
    "billingPeriodEnd" TIMESTAMP(3),
    "usageDate" TIMESTAMP(3) NOT NULL,
    "resourceId" TEXT,
    "pricingTerm" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "data_transfers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "data_transfers_id_key" ON "data_transfers"("id");

-- CreateIndex
CREATE INDEX "data_transfers_provider_orgId_usageDate_idx" ON "data_transfers"("provider", "orgId", "usageDate");

-- CreateIndex
CREATE INDEX "data_transfers_transferType_costAmount_idx" ON "data_transfers"("transferType", "costAmount");

-- CreateIndex
CREATE INDEX "data_transfers_sourceRegion_destinationRegion_idx" ON "data_transfers"("sourceRegion", "destinationRegion");

-- CreateIndex
CREATE INDEX "data_transfers_sourceServiceCode_idx" ON "data_transfers"("sourceServiceCode");

-- CreateIndex
CREATE INDEX "data_transfers_accountId_billingPeriodStart_idx" ON "data_transfers"("accountId", "billingPeriodStart");

-- CreateIndex
CREATE INDEX "data_transfers_provider_transferType_usageDate_costAmount_idx" ON "data_transfers"("provider", "transferType", "usageDate", "costAmount");
