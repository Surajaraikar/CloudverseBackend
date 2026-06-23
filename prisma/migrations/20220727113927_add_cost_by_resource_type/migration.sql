-- CreateTable
CREATE TABLE "cost_daily_by_resource_type" (
    "id" SERIAL NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "resourceTypeName" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_resource_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_weekly_by_resource_type" (
    "id" SERIAL NOT NULL,
    "resourceTypeName" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "weekOfYear" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_weekly_by_resource_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_monthly_by_resource_type" (
    "id" SERIAL NOT NULL,
    "resourceTypeName" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_monthly_by_resource_type_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_resource_type_id_key" ON "cost_daily_by_resource_type"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_by_resource_type_id_key" ON "cost_weekly_by_resource_type"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_resource_type_id_key" ON "cost_monthly_by_resource_type"("id");

-- AddForeignKey
ALTER TABLE "cost_daily_by_resource_type" ADD CONSTRAINT "cost_daily_by_resource_type_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_weekly_by_resource_type" ADD CONSTRAINT "cost_weekly_by_resource_type_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_monthly_by_resource_type" ADD CONSTRAINT "cost_monthly_by_resource_type_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
