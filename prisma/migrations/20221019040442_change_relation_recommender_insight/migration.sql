/*
  Warnings:

  - You are about to drop the column `recommendationId` on the `recommender_insight` table. All the data in the column will be lost.
  - You are about to drop the `_RecommenderInsightToResourceData` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_RecommenderInsightToResourceData" DROP CONSTRAINT "_RecommenderInsightToResourceData_A_fkey";

-- DropForeignKey
ALTER TABLE "_RecommenderInsightToResourceData" DROP CONSTRAINT "_RecommenderInsightToResourceData_B_fkey";

-- DropForeignKey
ALTER TABLE "recommender_insight" DROP CONSTRAINT "recommender_insight_recommendationId_fkey";

-- AlterTable
ALTER TABLE "recommender_insight" DROP COLUMN "recommendationId",
ADD COLUMN     "resourceDataId" INTEGER;

-- DropTable
DROP TABLE "_RecommenderInsightToResourceData";

-- CreateTable
CREATE TABLE "_RecommendationToRecommenderInsight" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_RecommendationToRecommenderInsight_AB_unique" ON "_RecommendationToRecommenderInsight"("A", "B");

-- CreateIndex
CREATE INDEX "_RecommendationToRecommenderInsight_B_index" ON "_RecommendationToRecommenderInsight"("B");

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RecommendationToRecommenderInsight" ADD CONSTRAINT "_RecommendationToRecommenderInsight_A_fkey" FOREIGN KEY ("A") REFERENCES "recommendation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RecommendationToRecommenderInsight" ADD CONSTRAINT "_RecommendationToRecommenderInsight_B_fkey" FOREIGN KEY ("B") REFERENCES "recommender_insight"("id") ON DELETE CASCADE ON UPDATE CASCADE;
