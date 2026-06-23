-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_READ_IOPS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_WRITE_IOPS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_NETWORK_RECEIVE_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_NETWORK_TRANSMIT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_DATABASE_CONNECTIONS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_SQL_MEMORY_UTILIZATION_METRIC';
