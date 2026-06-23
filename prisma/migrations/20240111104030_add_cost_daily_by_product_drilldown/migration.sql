-- CreateTable
CREATE TABLE "cost_daily_by_product_drilldown" (
    "id" SERIAL NOT NULL,
    "productId" INTEGER NOT NULL,
    "drilldownId" INTEGER,
    "provider" TEXT NOT NULL,
    "orgId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "actualCostInUsd" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_product_drilldown_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_product_drilldown_id_key" ON "cost_daily_by_product_drilldown"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_product_drilldown_productId_date_drilldownId__key" ON "cost_daily_by_product_drilldown"("productId", "date", "drilldownId", "provider");

-- AddForeignKey
ALTER TABLE "cost_daily_by_product_drilldown" ADD CONSTRAINT "cost_daily_by_product_drilldown_drilldownId_fkey" FOREIGN KEY ("drilldownId") REFERENCES "resource_drilldown"("id") ON DELETE SET NULL ON UPDATE CASCADE;
