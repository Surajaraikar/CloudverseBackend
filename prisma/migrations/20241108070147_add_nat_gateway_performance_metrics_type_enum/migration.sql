-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'NAT_GATEWAY_ACTIVE_CONNECTION_COUNT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'NAT_GATEWAY_BYTES_IN_FROM_DESTINATION_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC';
