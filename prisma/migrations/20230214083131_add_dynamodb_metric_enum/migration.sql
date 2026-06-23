-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'DYNAMO_DB_CONSUMED_READ_CAPACITY_UNITS';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'DYNAMO_DB_CONSUMED_WRITE_CAPACITY_UNITS';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'DYNAMO_DB_READ_THROTTLE_EVENTS';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'DYNAMO_DB_WRITE_THROTTLE_EVENTS';
