-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_MEMORY_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_FREEABLE_MEMORY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_NETWORK_RECEIVE_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_NETWORK_TRANSMIT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_READ_IOPS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_WRITE_IOPS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'RDS_AWS_DATABASE_CONNECTIONS_METRIC';
