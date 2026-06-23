-- CreateTable
CREATE TABLE "cost_monthly_by_integration" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "provider" TEXT NOT NULL,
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

    CONSTRAINT "cost_monthly_by_integration_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_by_integration_id_key" ON "cost_monthly_by_integration"("id");

-- AddForeignKey
ALTER TABLE "cost_monthly_by_integration" ADD CONSTRAINT "cost_monthly_by_integration_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
