-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'SYNAPSE_ANALYTICS_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'SYNAPSE_ANALYTICS_DWU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_CACHE_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_CACHE_CONNECTED_CLIENTS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_CACHE_SERVER_LOAD_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'MEMORYSTORE_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'MEMORYSTORE_MEMORY_UTILIZATION_METRIC';

-- AlterEnum
ALTER TYPE "ThresholdType" ADD VALUE 'Spot';
