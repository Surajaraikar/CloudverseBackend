/*
  Warnings:

  - A unique constraint covering the columns `[cloudId,containerId,name,isDeleted]` on the table `container_node` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'K8S_NODE_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'K8S_NODE_MEMORY_UTILIZATION_METRIC';

-- DropIndex
DROP INDEX "container_node_containerId_name_isDeleted_key";

-- CreateIndex
CREATE UNIQUE INDEX "container_node_cloudId_containerId_name_isDeleted_key" ON "container_node"("cloudId", "containerId", "name", "isDeleted");
