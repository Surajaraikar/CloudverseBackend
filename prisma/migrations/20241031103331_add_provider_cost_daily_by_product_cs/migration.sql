-- AlterTable
ALTER TABLE "cost_daily_by_common_service" ADD COLUMN     "provider" "CloudProvider";

-- AlterTable
ALTER TABLE "cost_daily_by_product" ADD COLUMN     "provider" "CloudProvider";
