-- CreateEnum
CREATE TYPE "PricingMode" AS ENUM ('ON_DEMAND', 'RESERVED');

-- AlterEnum
ALTER TYPE "ThresholdType" ADD VALUE 'UnderutilizedPaaS';

-- CreateTable
CREATE TABLE "service_pricing" (
    "id" SERIAL NOT NULL,
    "service" TEXT NOT NULL,
    "type" TEXT,
    "name" TEXT,
    "provider" "CloudProvider" NOT NULL,
    "regionId" TEXT,
    "hourlyCost" DOUBLE PRECISION,
    "pricingMode" "PricingMode" DEFAULT 'ON_DEMAND',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,

    CONSTRAINT "service_pricing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "service_pricing_id_key" ON "service_pricing"("id");

-- CreateIndex
CREATE UNIQUE INDEX "service_pricing_service_type_name_provider_regionId_key" ON "service_pricing"("service", "type", "name", "provider", "regionId");
