-- CreateTable
CREATE TABLE "reservations_coverage_daily" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "reservedHours"            DOUBLE PRECISION NOT NULL,
    "onDemandHours"           DOUBLE PRECISION NOT NULL,
    "totalRunningHours"       DOUBLE PRECISION NOT NULL,
    "coverageHoursPercentage" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reservations_coverage_daily_key" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "savings_plan_coverage_daily" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "spendCoveredBySavingsPlan"            DOUBLE PRECISION NOT NULL,
    "onDemandCost"           DOUBLE PRECISION NOT NULL,
    "totalCost"       DOUBLE PRECISION NOT NULL,
    "coveragePercentage" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "savings_plan_coverage_daily_key" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_coverage_daily_identity_integrationId_key" ON "savings_plan_coverage_daily"("date", "integrationId");

-- CreateIndex
CREATE UNIQUE INDEX "reservations_coverage_daily_identity_integrationId_key" ON "reservations_coverage_daily"("date", "integrationId");

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_coverage_daily_id_key" ON "savings_plan_coverage_daily"("id");

-- CreateIndex
CREATE UNIQUE INDEX "reservations_coverage_daily_id_key" ON "reservations_coverage_daily"("id");

-- AddForeignKey
ALTER TABLE "savings_plan_coverage_daily" ADD CONSTRAINT "savings_plan_coverage_daily_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations_coverage_daily" ADD CONSTRAINT "reservations_coverage_daily_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;