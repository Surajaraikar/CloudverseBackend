-- AlterTable
ALTER TABLE "cost_daily_by_common_service" ADD COLUMN     "onDemandCostInUsd" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "cost_daily_by_product" ADD COLUMN     "onDemandCostInUsd" DOUBLE PRECISION;
