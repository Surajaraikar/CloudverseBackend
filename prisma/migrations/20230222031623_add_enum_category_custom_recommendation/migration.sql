/*
  Warnings:

  - A unique constraint covering the columns `[thresholdResourceId,resourceDataId,datetime]` on the table `threshold_observation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `resourceDataId` to the `threshold_observation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "ResourceCategoryType" ADD VALUE 'CUSTOM_RECOMMENDATION';

-- AlterTable
ALTER TABLE "threshold_observation" ADD COLUMN     "resourceDataId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "threshold_observation_thresholdResourceId_resourceDataId_da_key" ON "threshold_observation"("thresholdResourceId", "resourceDataId", "datetime");

-- AddForeignKey
ALTER TABLE "threshold_observation" ADD CONSTRAINT "threshold_observation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
