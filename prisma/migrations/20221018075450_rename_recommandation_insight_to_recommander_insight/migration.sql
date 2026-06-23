-- DropForeignKey
ALTER TABLE "recommendation_insight" DROP CONSTRAINT "recommendation_insight_recommendationId_fkey";

-- AlterTable
ALTER TABLE "recommendation_insight" ALTER COLUMN "recommendationId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "recommendation_insight" ADD CONSTRAINT "recommendation_insight_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "recommendation"("id") ON DELETE SET NULL ON UPDATE CASCADE;
