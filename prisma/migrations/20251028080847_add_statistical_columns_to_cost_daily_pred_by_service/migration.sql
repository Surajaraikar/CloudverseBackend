-- AlterTable
ALTER TABLE "cost_daily_pred_by_service" ADD COLUMN     "average_baseline" DOUBLE PRECISION,
ADD COLUMN     "average_usage" DOUBLE PRECISION,
ADD COLUMN     "impact_cost" DOUBLE PRECISION,
ADD COLUMN     "impact_percent" DOUBLE PRECISION,
ADD COLUMN     "standard_deviation" DOUBLE PRECISION,
ADD COLUMN     "usage_impact" DOUBLE PRECISION,
ADD COLUMN     "usage_impact_percent" DOUBLE PRECISION;
