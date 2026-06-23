-- DropForeignKey
ALTER TABLE "resource_metrics_daily" DROP CONSTRAINT "resource_metrics_daily_regionId_fkey";

-- DropForeignKey
ALTER TABLE "resource_metrics_hourly" DROP CONSTRAINT "resource_metrics_hourly_regionId_fkey";

-- DropForeignKey
ALTER TABLE "resource_metrics_monthly" DROP CONSTRAINT "resource_metrics_monthly_regionId_fkey";

-- DropForeignKey
ALTER TABLE "resource_metrics_weekly" DROP CONSTRAINT "resource_metrics_weekly_regionId_fkey";
