-- CreateEnum
CREATE TYPE "ResourceDataPricingModeEnum" AS ENUM ('ON_DEMAND', 'SPOT', 'RESERVED');

-- AlterTable
ALTER TABLE "resource_data" ADD COLUMN "pricingMode" "ResourceDataPricingModeEnum" DEFAULT 'ON_DEMAND';
