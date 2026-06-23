-- CreateEnum
CREATE TYPE "SavingPlanState" AS ENUM ('PAYMENT_PENDING', 'PAYMENT_FAILED', 'ACTIVE', 'RETIRED', 'QUEUED', 'QUEUED_DELETED', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "SavingPlanPaymentOption" AS ENUM ('UNKNOWN', 'ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT');

-- CreateTable
CREATE TABLE "savings_plan_utilization_daily" (
    "id" SERIAL NOT NULL,
    "savingsPlanId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "netSavings" DOUBLE PRECISION NOT NULL,
    "onDemandCostEquivalent" DOUBLE PRECISION NOT NULL,
    "totalCommitment" DOUBLE PRECISION NOT NULL,
    "usedCommitment" DOUBLE PRECISION NOT NULL,
    "unusedCommitment" DOUBLE PRECISION NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "savings_plan_utilization_daily_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "savings_plan" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "offeringId" TEXT NOT NULL,
    "identity" TEXT NOT NULL,
    "arn" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "start" TIMESTAMP(3) NOT NULL,
    "end" TIMESTAMP(3) NOT NULL,
    "state" "SavingPlanState" NOT NULL DEFAULT 'UNKNOWN',
    "type" TEXT NOT NULL,
    "paymentOption" "SavingPlanPaymentOption" NOT NULL DEFAULT 'UNKNOWN',
    "productTypes" TEXT[],
    "currencyUnit" TEXT,
    "commitment" DOUBLE PRECISION NOT NULL,
    "upfrontPaymentAmount" DOUBLE PRECISION NOT NULL,
    "recurringPaymentAmount" DOUBLE PRECISION NOT NULL,
    "termDurationInSeconds" DOUBLE PRECISION NOT NULL,
    "region" TEXT,
    "instanceFamily" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "tags" JSONB,

    CONSTRAINT "savings_plan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_utilization_daily_id_key" ON "savings_plan_utilization_daily"("id");

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_id_key" ON "savings_plan"("id");

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_identity_integrationId_key" ON "savings_plan"("identity", "integrationId");

-- AddForeignKey
ALTER TABLE "savings_plan_utilization_daily" ADD CONSTRAINT "savings_plan_utilization_daily_savingsPlanId_fkey" FOREIGN KEY ("savingsPlanId") REFERENCES "savings_plan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "savings_plan" ADD CONSTRAINT "savings_plan_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
