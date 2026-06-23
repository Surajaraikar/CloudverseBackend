-- CreateTable
CREATE TABLE "cost_daily_by_region" (
    "id" SERIAL NOT NULL,
    "regionId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_region_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_daily_by_zone" (
    "id" SERIAL NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "zoneId" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_zone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_daily_by_department" (
    "id" SERIAL NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "department" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_department_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_region_id_key" ON "cost_daily_by_region"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_zone_id_key" ON "cost_daily_by_zone"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_department_id_key" ON "cost_daily_by_department"("id");

-- AddForeignKey
ALTER TABLE "cost_daily_by_region" ADD CONSTRAINT "cost_daily_by_region_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_daily_by_zone" ADD CONSTRAINT "cost_daily_by_zone_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_daily_by_department" ADD CONSTRAINT "cost_daily_by_department_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
