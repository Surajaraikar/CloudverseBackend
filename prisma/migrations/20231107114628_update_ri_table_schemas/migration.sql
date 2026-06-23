/*
  Warnings:

  - A unique constraint covering the columns `[savingsPlanId,date]` on the table `savings_plan_utilization_daily` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `state` on the `savings_plan` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `paymentOption` on the `savings_plan` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "savings_plan" DROP COLUMN "state",
ADD COLUMN     "state" TEXT NOT NULL,
DROP COLUMN "paymentOption",
ADD COLUMN     "paymentOption" TEXT NOT NULL;

-- DropEnum
DROP TYPE "SavingPlanPaymentOption";

-- DropEnum
DROP TYPE "SavingPlanState";

-- CreateTable
CREATE TABLE "reservation" (
    "id" SERIAL NOT NULL,
    "reservationId" TEXT NOT NULL,
    "subscriptionId" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "accountName" TEXT NOT NULL,
    "serviceName" TEXT,
    "integrationId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "numberOfInstances" INTEGER,
    "region" TEXT,
    "platform" TEXT,
    "tenancy" TEXT,
    "paymentType" TEXT,
    "offeringType" TEXT,
    "instanceFamily" TEXT,
    "instanceType" TEXT,
    "cancellationDateTime" TIMESTAMP(3),
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "availabilityZone" TEXT,
    "averageOnDemandHourlyRate" DOUBLE PRECISION,
    "effectiveHourlyRate" DOUBLE PRECISION,
    "hourlyRecurringFee" DOUBLE PRECISION,
    "arn" TEXT,
    "scope" TEXT,
    "sizeFlexibility" TEXT,
    "subscriptionStatus" TEXT,
    "totalAssetValue" DOUBLE PRECISION,
    "upfrontFee" DOUBLE PRECISION,

    CONSTRAINT "reservation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservations_utilization_daily" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "usedHours" DOUBLE PRECISION,
    "unusedHours" DOUBLE PRECISION,
    "purchasedHours" DOUBLE PRECISION,
    "purchasedUnits" DOUBLE PRECISION,
    "costForUnusedHours" DOUBLE PRECISION,
    "potentialSavings" DOUBLE PRECISION,
    "percentage" DOUBLE PRECISION,
    "netSavings" DOUBLE PRECISION,
    "status" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "reservationId" INTEGER NOT NULL,
    "totalActualHours" DOUBLE PRECISION,
    "totalActualUnits" DOUBLE PRECISION,
    "unusedHourUnits" DOUBLE PRECISION,
    "onDemandCostOfRIHoursUsed" DOUBLE PRECISION,
    "amortizedUpfrontFee" DOUBLE PRECISION,
    "amortizedRecurringFee" DOUBLE PRECISION,
    "totalAmortizedFee" DOUBLE PRECISION,
    "unusedHoursRICost" DOUBLE PRECISION,
    "realizedSavings" DOUBLE PRECISION,
    "unRealizedSavings" DOUBLE PRECISION,

    CONSTRAINT "reservations_utilization_daily_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "reservation_id_key" ON "reservation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "reservation_integrationId_subscriptionId_key" ON "reservation"("integrationId", "subscriptionId");

-- CreateIndex
CREATE UNIQUE INDEX "reservations_utilization_daily_id_key" ON "reservations_utilization_daily"("id");

-- CreateIndex
CREATE UNIQUE INDEX "reservations_utilization_daily_reservationId_date_key" ON "reservations_utilization_daily"("reservationId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_utilization_daily_savingsPlanId_date_key" ON "savings_plan_utilization_daily"("savingsPlanId", "date");

-- AddForeignKey
ALTER TABLE "reservation" ADD CONSTRAINT "reservation_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations_utilization_daily" ADD CONSTRAINT "reservations_utilization_daily_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "reservation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
