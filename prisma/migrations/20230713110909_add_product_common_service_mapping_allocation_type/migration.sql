-- CreateEnum
CREATE TYPE "CommonServiceAllocationMode" AS ENUM ('MANUAL', 'COST_SHARE');

-- AlterTable
ALTER TABLE "product_common_service_mapping" ADD COLUMN     "type" "CommonServiceAllocationMode";
