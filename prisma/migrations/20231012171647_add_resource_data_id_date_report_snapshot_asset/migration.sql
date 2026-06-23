-- AlterTable
ALTER TABLE "report_snapshot_asset" ADD COLUMN     "date" TIMESTAMP(3),
ADD COLUMN     "resourceDataId" INTEGER;

-- AddForeignKey
ALTER TABLE "report_snapshot_asset" ADD CONSTRAINT "report_snapshot_asset_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;
