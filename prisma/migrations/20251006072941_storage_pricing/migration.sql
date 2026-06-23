-- CreateTable
CREATE TABLE "storage_pricing" (
    "id" SERIAL NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "location" TEXT NOT NULL,
    "storageClass" TEXT NOT NULL,
    "pricePerUnit" DECIMAL(10,8) NOT NULL,
    "unit" TEXT NOT NULL,
    "usageType" TEXT NOT NULL,
    "startingRange" TEXT NOT NULL,
    "endingRange" TEXT NOT NULL,
    "productFamily" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "effectiveDate" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "storage_pricing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "storage_pricing_location_usageType_idx" ON "storage_pricing"("location", "usageType");
