-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_USED_CAPACITY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_BLOB_CAPACITY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_BLOB_COUNT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_BLOB_PROVISIONED_SIZE_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_CONTAINER_COUNT_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_INDEX_CAP_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_TRANSACTIONS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_INGRESS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_EGRESS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_SUCCESS_SERVER_LATENCY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_SUCCESS_E2E_LATENCY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_STORAGE_AVAILABILITY_METRIC';
