/*
  Warnings:

  - You are about to drop the column `resourceDataId` on the `recommender_insight` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "recommender_insight" DROP CONSTRAINT "recommender_insight_resourceDataId_fkey";

-- AlterTable
ALTER TABLE "recommender_insight" DROP COLUMN "resourceDataId";

-- CreateTable
CREATE TABLE "_RecommenderInsightToResourceData" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_RecommenderInsightToResourceData_AB_unique" ON "_RecommenderInsightToResourceData"("A", "B");

-- CreateIndex
CREATE INDEX "_RecommenderInsightToResourceData_B_index" ON "_RecommenderInsightToResourceData"("B");

-- AddForeignKey
ALTER TABLE "_RecommenderInsightToResourceData" ADD CONSTRAINT "_RecommenderInsightToResourceData_A_fkey" FOREIGN KEY ("A") REFERENCES "recommender_insight"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RecommenderInsightToResourceData" ADD CONSTRAINT "_RecommenderInsightToResourceData_B_fkey" FOREIGN KEY ("B") REFERENCES "resource_data"("id") ON DELETE CASCADE ON UPDATE CASCADE;
