/*
  Warnings:

  - You are about to drop the `cost_tag` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "cost_tag" DROP CONSTRAINT "cost_tag_integrationId_fkey";

-- DropTable
DROP TABLE "cost_tag";

-- CreateTable
CREATE TABLE "databricks_cost_and_usage" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "cloudId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "tags" JSONB,
    "amount" DOUBLE PRECISION,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "databricks_cost_and_usage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "databricks_cost_and_usage_id_key" ON "databricks_cost_and_usage"("id");

-- CreateIndex
CREATE INDEX "cost_tag_integrationId_date_index" ON "databricks_cost_and_usage"("integrationId", "date");

-- AddForeignKey
ALTER TABLE "databricks_cost_and_usage" ADD CONSTRAINT "databricks_cost_and_usage_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
