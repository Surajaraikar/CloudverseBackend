/*
  Warnings:

  - You are about to drop the column `name` on the `threshold_category` table. All the data in the column will be lost.
  - You are about to drop the `threshold_tenant` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[type]` on the table `threshold_category` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[type]` on the table `threshold_resource` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[thresholdCategoryId,type]` on the table `threshold_resource` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `type` to the `threshold_category` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `unit` on the `threshold_observation` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `type` on the `threshold_resource` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "threshold_tenant" DROP CONSTRAINT "threshold_tenant_thresholdCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "threshold_tenant" DROP CONSTRAINT "threshold_tenant_thresholdResourceId_fkey";

-- AlterTable
ALTER TABLE "threshold_category" DROP COLUMN "name",
ADD COLUMN     "type" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "threshold_observation" DROP COLUMN "unit",
ADD COLUMN     "unit" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "threshold_resource" DROP COLUMN "type",
ADD COLUMN     "type" TEXT NOT NULL;

-- DropTable
DROP TABLE "threshold_tenant";

-- DropEnum
DROP TYPE "ThresholdResourceEnum";

-- DropEnum
DROP TYPE "Unit";

-- CreateTable
CREATE TABLE "threshold_setting_tenant" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "thresholdCategoryId" INTEGER NOT NULL,
    "thresholdResourceId" INTEGER NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL,
    "type" "ThresholdType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "threshold_setting_tenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResourceStateObservation" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "datetime" TIMESTAMP(3) NOT NULL,
    "fromState" TEXT NOT NULL,
    "toState" TEXT NOT NULL,

    CONSTRAINT "ResourceStateObservation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "threshold_setting_tenant_id_key" ON "threshold_setting_tenant"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_setting_tenant_orgId_thresholdCategoryId_threshol_key" ON "threshold_setting_tenant"("orgId", "thresholdCategoryId", "thresholdResourceId");

-- CreateIndex
CREATE UNIQUE INDEX "ResourceStateObservation_id_key" ON "ResourceStateObservation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_category_type_key" ON "threshold_category"("type");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_resource_type_key" ON "threshold_resource"("type");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_resource_thresholdCategoryId_type_key" ON "threshold_resource"("thresholdCategoryId", "type");

-- AddForeignKey
ALTER TABLE "threshold_setting_tenant" ADD CONSTRAINT "threshold_setting_tenant_thresholdCategoryId_fkey" FOREIGN KEY ("thresholdCategoryId") REFERENCES "threshold_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_setting_tenant" ADD CONSTRAINT "threshold_setting_tenant_thresholdResourceId_fkey" FOREIGN KEY ("thresholdResourceId") REFERENCES "threshold_resource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResourceStateObservation" ADD CONSTRAINT "ResourceStateObservation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
