-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_INGRESS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_EGRESS_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_SUCCESS_SERVER_LATENCY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_SUCCESS_E2E_LATENCY_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'AZURE_ACCOUNT_STORAGE_AVAILABILITY_METRIC';
