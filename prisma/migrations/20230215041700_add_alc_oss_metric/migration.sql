-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'STORAGE_ALC_OSS_USER_INTERNET_TX';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND';
