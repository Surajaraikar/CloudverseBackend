-- AlterTable
ALTER TABLE "recommendation" ADD COLUMN     "regionId" TEXT;

-- AddForeignKey
ALTER TABLE "recommendation" ADD CONSTRAINT "recommendation_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;
