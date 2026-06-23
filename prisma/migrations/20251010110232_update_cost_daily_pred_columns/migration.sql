-- AlterTable
ALTER TABLE "cost_daily_pred_by_service" ADD COLUMN     "usage_unit" VARCHAR(50),
ALTER COLUMN "predicted_cost" DROP NOT NULL,
ALTER COLUMN "predicted_usage" SET DATA TYPE DECIMAL(30,2);
