-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'ELASTICACHE_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'ELASTICACHE_MEMORY_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'ELASTICACHE_NETWORK_IN_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'ELASTICACHE_NETWORK_OUT_METRIC';
