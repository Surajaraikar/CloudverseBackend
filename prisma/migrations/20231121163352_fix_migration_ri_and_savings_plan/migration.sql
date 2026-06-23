-- *
--   Warnings:
--
--   - A unique constraint covering the columns `[integrationId,date]` on the table `reservations_coverage_daily` will be added. If there are existing duplicate values, this will fail.
--   - A unique constraint covering the columns `[integrationId,date]` on the table `savings_plan_coverage_daily` will be added. If there are existing duplicate values, this will fail.
--
-- */
-- DropIndex
DROP INDEX "reservations_coverage_daily_identity_integrationId_key";

-- DropIndex
DROP INDEX "savings_plan_coverage_daily_identity_integrationId_key";

-- AlterTable
ALTER TABLE "reservations_coverage_daily" RENAME CONSTRAINT "reservations_coverage_daily_key" TO "reservations_coverage_daily_pkey";

-- AlterTable
ALTER TABLE "savings_plan_coverage_daily" RENAME CONSTRAINT "savings_plan_coverage_daily_key" TO "savings_plan_coverage_daily_pkey";

-- CreateIndex
CREATE UNIQUE INDEX "reservations_coverage_daily_integrationId_date_key" ON "reservations_coverage_daily"("integrationId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "savings_plan_coverage_daily_integrationId_date_key" ON "savings_plan_coverage_daily"("integrationId", "date");
