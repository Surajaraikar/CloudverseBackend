-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'REDSHIFT_CPU_UTILIZATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'REDSHIFT_READ_THROUGHPUT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'REDSHIFT_WRITE_THROUGHPUT_METRIC';
