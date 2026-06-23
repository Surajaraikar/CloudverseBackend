/*
  Warnings:

  - You are about to drop the `cost` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "cost" DROP CONSTRAINT "cost_jobInfoId_fkey";

-- DropTable
DROP TABLE "cost";

-- CreateTable
CREATE TABLE "cost_daily" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_id_key" ON "cost_daily"("id");

-- AddForeignKey
ALTER TABLE "cost_daily" ADD CONSTRAINT "cost_daily_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
