-- CreateTable
CREATE TABLE "cost_daily_by_tenant" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "actualCost" DOUBLE PRECISION,
    "actualCostInUsd" DOUBLE PRECISION,
    "standardDeviation" DOUBLE PRECISION,
    "lowerControlLimit" DOUBLE PRECISION,
    "upperControlLimit" DOUBLE PRECISION,
    "isAnomaly" BOOLEAN,
    "date" TIMESTAMP(3) NOT NULL,
    "sampleSize" INTEGER,
    "average" DOUBLE PRECISION,
    "averageInUsd" DOUBLE PRECISION,
    "forecast" DOUBLE PRECISION,
    "forecastInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_tenant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_tenant_id_key" ON "cost_daily_by_tenant"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_tenant_orgId_date_key" ON "cost_daily_by_tenant"("orgId", "date");
