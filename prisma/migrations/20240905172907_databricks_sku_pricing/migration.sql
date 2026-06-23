-- CreateTable
CREATE TABLE "databricks_sku_pricing" (
    "id" SERIAL NOT NULL,
    "accountId" TEXT NOT NULL,
    "skuName" TEXT NOT NULL,
    "cloud" "CloudProvider" NOT NULL,
    "currencyUnit" TEXT NOT NULL,
    "usageUnit" TEXT NOT NULL,
    "pricing" JSONB NOT NULL,
    "defaultPricing" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "databricks_sku_pricing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "databricks_sku_pricing_id_key" ON "databricks_sku_pricing"("id");
