-- CreateTable
CREATE TABLE "cost_overtime_daily" (
    "cost" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "orgId" INTEGER NOT NULL,
    "provider" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "cost_overtime_weekly" (
    "cost" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "orgId" INTEGER NOT NULL,
    "provider" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "cost_overtime_monthly" (
    "cost" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "orgId" INTEGER NOT NULL,
    "provider" TEXT NOT NULL
);

-- CreateIndex
CREATE INDEX "cost_overtime_daily_orgId_date_idx" ON "cost_overtime_daily"("orgId", "date");

-- CreateIndex
CREATE INDEX "cost_overtime_daily_provider_idx" ON "cost_overtime_daily"("provider");

-- CreateIndex
CREATE UNIQUE INDEX "cost_overtime_daily_orgId_provider_date_currency_key" ON "cost_overtime_daily"("orgId", "provider", "date", "currency");

-- CreateIndex
CREATE INDEX "cost_overtime_weekly_orgId_date_idx" ON "cost_overtime_weekly"("orgId", "date");

-- CreateIndex
CREATE INDEX "cost_overtime_weekly_provider_idx" ON "cost_overtime_weekly"("provider");

-- CreateIndex
CREATE UNIQUE INDEX "cost_overtime_weekly_orgId_provider_date_currency_key" ON "cost_overtime_weekly"("orgId", "provider", "date", "currency");

-- CreateIndex
CREATE INDEX "cost_overtime_monthly_orgId_date_idx" ON "cost_overtime_monthly"("orgId", "date");

-- CreateIndex
CREATE INDEX "cost_overtime_monthly_provider_idx" ON "cost_overtime_monthly"("provider");

-- CreateIndex
CREATE UNIQUE INDEX "cost_overtime_monthly_orgId_provider_date_currency_key" ON "cost_overtime_monthly"("orgId", "provider", "date", "currency");
