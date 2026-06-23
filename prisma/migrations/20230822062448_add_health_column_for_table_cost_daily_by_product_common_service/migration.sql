-- CreateEnum
CREATE TYPE "PerspectiveHealth" AS ENUM ('HEALTHY', 'ALERTS', 'STOPPED');

-- AlterEnum
ALTER TYPE "PerspectiveType" ADD VALUE 'COMMON_SERVICE';

-- AlterTable
ALTER TABLE "cost_daily_by_common_service" ADD COLUMN     "health" "PerspectiveHealth";

-- AlterTable
ALTER TABLE "cost_daily_by_product" ADD COLUMN     "health" "PerspectiveHealth";
