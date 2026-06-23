-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_TOTAL_ERROR_RATE_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_4XX_ERROR_RATE_METRIC';
ALTER TYPE "PerformanceMetricsTypeEnum" ADD VALUE 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC';
