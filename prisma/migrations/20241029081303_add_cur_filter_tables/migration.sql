/*
  Warnings:

  - You are about to drop the column `cloudId` on the `databricks_cost_and_usage` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[orgId,provider,type,key,value]` on the table `tag` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `clusterId` to the `databricks_cost_and_usage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pullFromIntegrationId` to the `databricks_cost_and_usage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `workspaceId` to the `databricks_cost_and_usage` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "databricks_cost_and_usage" DROP CONSTRAINT "databricks_cost_and_usage_integrationId_fkey";

-- DropIndex
DROP INDEX "tag_orgId_type_key_value_key";

-- AlterTable
ALTER TABLE "databricks_cost_and_usage" DROP COLUMN "cloudId",
ADD COLUMN     "clusterId" TEXT NOT NULL,
ADD COLUMN     "clusterName" TEXT,
ADD COLUMN     "clusterNodeType" TEXT,
ADD COLUMN     "dbus" DOUBLE PRECISION,
ADD COLUMN     "machineHours" DOUBLE PRECISION,
ADD COLUMN     "pullFromIntegrationId" INTEGER NOT NULL,
ADD COLUMN     "region" TEXT,
ADD COLUMN     "workspaceId" TEXT NOT NULL,
ALTER COLUMN "integrationId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "tag" ADD COLUMN     "provider" "CloudProvider",
ADD COLUMN     "pullFromIntegrationId" INTEGER;

-- CreateTable
CREATE TABLE "filter_service" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "pullFromIntegrationId" INTEGER,
    "serviceName" TEXT NOT NULL,
    "serviceCode" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "filter_service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "filter_region" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "pullFromIntegrationId" INTEGER,
    "regionCode" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "filter_region_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "filter_service_id_key" ON "filter_service"("id");

-- CreateIndex
CREATE UNIQUE INDEX "filter_region_id_key" ON "filter_region"("id");

-- CreateIndex
CREATE UNIQUE INDEX "tag_orgId_provider_type_key_value_key" ON "tag"("orgId", "provider", "type", "key", "value");

-- AddForeignKey
ALTER TABLE "databricks_cost_and_usage" ADD CONSTRAINT "databricks_cost_and_usage_pullFromIntegrationId_fkey" FOREIGN KEY ("pullFromIntegrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tag" ADD CONSTRAINT "tag_pullFromIntegrationId_fkey" FOREIGN KEY ("pullFromIntegrationId") REFERENCES "integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;
