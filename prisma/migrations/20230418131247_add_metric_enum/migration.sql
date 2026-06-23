-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC';
