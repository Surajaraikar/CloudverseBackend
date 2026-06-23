-- AlterTable
ALTER TABLE "cost_billing" ADD COLUMN     "credit" DOUBLE PRECISION DEFAULT 0;

-- AlterTable
ALTER TABLE "cost_daily" ADD COLUMN     "credit" DOUBLE PRECISION DEFAULT 0;
