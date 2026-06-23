-- AlterTable
ALTER TABLE "cost_daily_by_common_service" ADD COLUMN     "averageInUsd" DOUBLE PRECISION,
ADD COLUMN     "isAnomaly" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "lowerControlLimit" DOUBLE PRECISION,
ADD COLUMN     "sampleSize" INTEGER,
ADD COLUMN     "standardDeviation" DOUBLE PRECISION,
ADD COLUMN     "upperControlLimit" DOUBLE PRECISION;
