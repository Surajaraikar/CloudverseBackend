-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'VOLUME_READ_IOPS';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'VOLUME_WRITE_IOPS';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'VOLUME_READ_IOPS_PERCENT';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'VOLUME_WRITE_IOPS_PERCENT';
