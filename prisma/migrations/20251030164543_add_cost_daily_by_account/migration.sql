-- CreateTable
CREATE TABLE "cost_daily_by_account" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "provider" TEXT,
    "actualCost" DOUBLE PRECISION,
    "actualCostInUsd" DOUBLE PRECISION,
    "currencyUnit" TEXT,
    "forecast" DOUBLE PRECISION,
    "forecastInUsd" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_account_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cost_daily_by_account_integrationId_date_idx" ON "cost_daily_by_account"("integrationId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_account_integrationId_date_key" ON "cost_daily_by_account"("integrationId", "date");

-- AddForeignKey
ALTER TABLE "cost_daily_by_account" ADD CONSTRAINT "cost_daily_by_account_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
