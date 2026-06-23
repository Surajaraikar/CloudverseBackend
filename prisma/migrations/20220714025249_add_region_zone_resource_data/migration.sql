-- AlterTable
ALTER TABLE "resource_data" ADD COLUMN     "regionId" TEXT,
ADD COLUMN     "zoneId" TEXT;

-- AddForeignKey
ALTER TABLE "resource_data" ADD CONSTRAINT "resource_data_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;
