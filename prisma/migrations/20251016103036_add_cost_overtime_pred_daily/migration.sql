-- AlterTable
ALTER TABLE "storage_pricing" ALTER COLUMN "pricePerUnit" SET DATA TYPE DECIMAL(65,30);

-- CreateTable
CREATE TABLE "cost_overtime_pred_daily" (
    "forecastCost" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "orgId" INTEGER NOT NULL,
    "provider" TEXT NOT NULL
);

-- CreateIndex
CREATE INDEX "cost_overtime_pred_daily_orgId_date_idx" ON "cost_overtime_pred_daily"("orgId", "date");

-- CreateIndex
CREATE INDEX "cost_overtime_pred_daily_provider_idx" ON "cost_overtime_pred_daily"("provider");

-- CreateIndex
CREATE UNIQUE INDEX "cost_overtime_pred_daily_orgId_provider_date_currency_key" ON "cost_overtime_pred_daily"("orgId", "provider", "date", "currency");
