/*
  Warnings:

  - A unique constraint covering the columns `[recommendationId,datetime]` on the table `threshold_result` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `resourceDataId` to the `threshold_result` table without a default value. This is not possible if the table is not empty.
  - Added the required column `thresholdCategoryId` to the `threshold_result` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "threshold_result" ADD COLUMN     "resourceDataId" INTEGER NOT NULL,
ADD COLUMN     "thresholdCategoryId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "threshold_result_recommendationId_datetime_key" ON "threshold_result"("recommendationId", "datetime");

-- AddForeignKey
ALTER TABLE "threshold_result" ADD CONSTRAINT "threshold_result_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_result" ADD CONSTRAINT "threshold_result_thresholdCategoryId_fkey" FOREIGN KEY ("thresholdCategoryId") REFERENCES "threshold_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
