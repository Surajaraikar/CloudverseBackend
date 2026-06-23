-- AlterTable
ALTER TABLE "resource_metrics_daily" ADD COLUMN     "totalValue" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "resource_metrics_hourly" ADD COLUMN     "totalValue" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "resource_metrics_monthly" ADD COLUMN     "totalValue" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "resource_metrics_weekly" ADD COLUMN     "totalValue" DOUBLE PRECISION;
