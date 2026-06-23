-- CreateTable
CREATE TABLE "cost_billing" (
    "id" SERIAL NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_billing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_billing_id_key" ON "cost_billing"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_billing_jobInfoId_date_key" ON "cost_billing"("jobInfoId", "date");

-- AddForeignKey
ALTER TABLE "cost_billing" ADD CONSTRAINT "cost_billing_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
