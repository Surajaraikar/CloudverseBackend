-- DropForeignKey
ALTER TABLE "azure_cost_and_usage" DROP CONSTRAINT "azure_cost_and_usage_integrationId_fkey";

-- DropIndex
DROP INDEX "azure_cost_and_usage_date_integrationId_orgId_resourceGroup_idx";

-- AlterTable
ALTER TABLE "azure_cost_and_usage" ALTER COLUMN "integrationId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "azure_cost_and_usage_date_subscriptionId_orgId_resourceGrou_idx" ON "azure_cost_and_usage"("date", "subscriptionId", "orgId", "resourceGroup", "meterCategory");
