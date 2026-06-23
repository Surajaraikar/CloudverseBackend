-- CreateTable
CREATE TABLE "azure_pay_as_you_go_prices" (
    "id" SERIAL NOT NULL,
    "currencyCode" TEXT NOT NULL,
    "tierMinimumUnits" DOUBLE PRECISION NOT NULL,
    "retailPrice" DOUBLE PRECISION NOT NULL,
    "unitPrice" DOUBLE PRECISION NOT NULL,
    "armRegionName" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "effectiveStartDate" TIMESTAMP(3) NOT NULL,
    "meterId" TEXT NOT NULL,
    "meterName" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "skuId" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "skuName" TEXT NOT NULL,
    "serviceName" TEXT NOT NULL,
    "serviceId" TEXT NOT NULL,
    "serviceFamily" TEXT NOT NULL,
    "unitOfMeasure" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "isPrimaryMeterRegion" BOOLEAN NOT NULL,
    "armSkuName" TEXT NOT NULL,

    CONSTRAINT "azure_pay_as_you_go_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "azure_pay_as_you_go_prices_id_key" ON "azure_pay_as_you_go_prices"("id");

-- CreateIndex
CREATE UNIQUE INDEX "azure_pay_as_you_go_prices_productName_skuName_armRegionNam_key" ON "azure_pay_as_you_go_prices"("productName", "skuName", "armRegionName", "unitOfMeasure");
