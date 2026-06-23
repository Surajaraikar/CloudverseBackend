-- CreateTable
CREATE TABLE "cost_daily_by_common_service" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "actualCost" DOUBLE PRECISION,
    "actualCostInUsd" DOUBLE PRECISION,
    "date" TIMESTAMP(3) NOT NULL,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_common_service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_common_service_id_key" ON "cost_daily_by_common_service"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_common_service_commonServiceId_date_key" ON "cost_daily_by_common_service"("commonServiceId", "date");
