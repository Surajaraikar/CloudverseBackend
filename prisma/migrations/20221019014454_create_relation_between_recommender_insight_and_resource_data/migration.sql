-- AlterTable
ALTER TABLE "recommender_insight" ADD COLUMN     "resourceDataId" INTEGER;

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;
