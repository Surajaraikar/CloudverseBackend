/*
  Warnings:

  - Added the required column `jobInfoId` to the `recommendation_insight` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "recommendation_insight" ADD COLUMN     "jobInfoId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "recommendation_insight" ADD CONSTRAINT "recommendation_insight_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
