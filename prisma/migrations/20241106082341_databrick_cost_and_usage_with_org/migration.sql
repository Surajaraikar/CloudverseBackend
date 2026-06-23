/*
  Warnings:

  - Added the required column `orgId` to the `databricks_cost_and_usage` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "databricks_cost_and_usage_integrationId_date_index";

-- AlterTable
ALTER TABLE "databricks_cost_and_usage" ADD COLUMN     "orgId" INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX "databricks_cost_and_usage_orgid_date_index" ON "databricks_cost_and_usage"("orgId", "date");
