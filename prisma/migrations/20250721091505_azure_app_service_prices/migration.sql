-- CreateTable
CREATE TABLE "azure_app_service_prices" (
    "id" SERIAL NOT NULL,
    "skuName" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "unitPrice" DOUBLE PRECISION NOT NULL,
    "currencyCode" TEXT NOT NULL,
    "armRegionName" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "unitOfMeasure" TEXT NOT NULL,
    "effectiveDate" TIMESTAMP(3) NOT NULL,
    "pricingType" TEXT NOT NULL,
    "armSkuName" TEXT NOT NULL,
    "reservationTerm" TEXT,
    "platform" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "azure_app_service_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "azure_app_service_prices_productName_skuName_armRegionName__idx" ON "azure_app_service_prices"("productName", "skuName", "armRegionName", "pricingType");
