/*
  Warnings:

  - You are about to alter the column `hourly_cost` on the `export_azure_sql_prices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,6)` to `DoublePrecision`.
  - You are about to alter the column `monthly_cost` on the `export_azure_sql_prices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,6)` to `DoublePrecision`.
  - You are about to alter the column `storage_cost_per_gb` on the `export_azure_sql_prices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,6)` to `DoublePrecision`.
  - You are about to alter the column `backup_cost_per_gb` on the `export_azure_sql_prices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,6)` to `DoublePrecision`.
  - A unique constraint covering the columns `[id]` on the table `export_azure_sql_prices` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[integrationId,subscriptionId,reservationId]` on the table `reservation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "reservation_integrationId_subscriptionId_key";

-- AlterTable
ALTER TABLE "export_azure_sql_prices" ALTER COLUMN "hourly_cost" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "monthly_cost" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "storage_cost_per_gb" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "backup_cost_per_gb" SET DATA TYPE DOUBLE PRECISION;

-- CreateIndex
CREATE UNIQUE INDEX "export_azure_sql_prices_id_key" ON "export_azure_sql_prices"("id");

-- CreateIndex
CREATE UNIQUE INDEX "reservation_integrationId_subscriptionId_reservationId_key" ON "reservation"("integrationId", "subscriptionId", "reservationId");

-- RenameIndex
ALTER INDEX "export_azure_sql_prices_sql_instance_type_region_id_database_en" RENAME TO "export_azure_sql_prices_sql_instance_type_region_id_databas_idx";
