-- CreateEnum
CREATE TYPE "Unit" AS ENUM ('percent', 'count', 'operation', 'byte', 'byte_second', 'kb', 'mb', 'day');

-- CreateEnum
CREATE TYPE "ThresholdType" AS ENUM ('Idle', 'Underutilised');

-- CreateEnum
CREATE TYPE "ThresholdResourceEnum" AS ENUM ('COMPUTE_CPU_UTILIZATION', 'COMPUTE_MEMORY_UTILIZATION', 'COMPUTE_NETWORK', 'STORAGE_READ_IOPS', 'STORAGE_WRITE_IOPS', 'NETWORK_TRAFFIC', 'NETWORK_REQUEST_COUNT', 'SPANSHOT_AGE');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "RecommendationState" ADD VALUE 'IMPLEMENTED';
ALTER TYPE "RecommendationState" ADD VALUE 'DEPRECATED';
ALTER TYPE "RecommendationState" ADD VALUE 'ERROR_PRONE';

-- AlterTable
ALTER TABLE "recommendation" ADD COLUMN     "isCustom" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "cloudState" DROP NOT NULL;

-- CreateTable
CREATE TABLE "threshold_category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "period" INTEGER NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "threshold_category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "threshold_mapping" (
    "id" SERIAL NOT NULL,
    "resourceTypeId" INTEGER NOT NULL,
    "thresholdCategoryId" INTEGER NOT NULL,

    CONSTRAINT "threshold_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "threshold_resource" (
    "id" SERIAL NOT NULL,
    "thresholdCategoryId" INTEGER NOT NULL,
    "type" "ThresholdResourceEnum" NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "threshold_resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "threshold_tenant" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "thresholdCategoryId" INTEGER NOT NULL,
    "thresholdResourceId" INTEGER NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" "Unit" NOT NULL,
    "type" "ThresholdType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "threshold_tenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "threshold_observation" (
    "id" SERIAL NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" "Unit" NOT NULL,
    "thresholdResourceId" INTEGER NOT NULL,
    "datetime" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "threshold_observation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "threshold_result" (
    "id" SERIAL NOT NULL,
    "recommendationId" INTEGER NOT NULL,
    "datetime" TIMESTAMP(3) NOT NULL,
    "startTime" TIMESTAMP(3),
    "endTime" TIMESTAMP(3),

    CONSTRAINT "threshold_result_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "threshold_category_id_key" ON "threshold_category"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_mapping_id_key" ON "threshold_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_mapping_thresholdCategoryId_resourceTypeId_key" ON "threshold_mapping"("thresholdCategoryId", "resourceTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_resource_id_key" ON "threshold_resource"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_tenant_id_key" ON "threshold_tenant"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_tenant_orgId_thresholdCategoryId_thresholdResourc_key" ON "threshold_tenant"("orgId", "thresholdCategoryId", "thresholdResourceId");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_observation_id_key" ON "threshold_observation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_result_id_key" ON "threshold_result"("id");

-- AddForeignKey
ALTER TABLE "threshold_mapping" ADD CONSTRAINT "threshold_mapping_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_mapping" ADD CONSTRAINT "threshold_mapping_thresholdCategoryId_fkey" FOREIGN KEY ("thresholdCategoryId") REFERENCES "threshold_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_resource" ADD CONSTRAINT "threshold_resource_thresholdCategoryId_fkey" FOREIGN KEY ("thresholdCategoryId") REFERENCES "threshold_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_tenant" ADD CONSTRAINT "threshold_tenant_thresholdCategoryId_fkey" FOREIGN KEY ("thresholdCategoryId") REFERENCES "threshold_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_tenant" ADD CONSTRAINT "threshold_tenant_thresholdResourceId_fkey" FOREIGN KEY ("thresholdResourceId") REFERENCES "threshold_resource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_observation" ADD CONSTRAINT "threshold_observation_thresholdResourceId_fkey" FOREIGN KEY ("thresholdResourceId") REFERENCES "threshold_resource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_result" ADD CONSTRAINT "threshold_result_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "recommendation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
