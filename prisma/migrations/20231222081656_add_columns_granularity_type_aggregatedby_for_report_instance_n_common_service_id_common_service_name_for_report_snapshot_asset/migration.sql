-- AlterTable
ALTER TABLE "report_instance" ADD COLUMN     "aggregatedBy" TEXT,
ADD COLUMN     "granularity" "ReportGranularityType",
ADD COLUMN     "type" "ReportType";

-- AlterTable
ALTER TABLE "report_snapshot_asset" ADD COLUMN     "commonServiceId" INTEGER,
ADD COLUMN     "commonServiceName" TEXT;
