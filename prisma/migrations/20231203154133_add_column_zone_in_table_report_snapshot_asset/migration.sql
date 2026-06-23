-- AlterTable
ALTER TABLE "report_instance" ALTER COLUMN "resourcesCount" DROP NOT NULL,
ALTER COLUMN "resourcesDiff" DROP NOT NULL;

-- AlterTable
ALTER TABLE "report_snapshot_asset" ADD COLUMN     "zone" JSONB,
ALTER COLUMN "costUnit" SET DEFAULT 'USD',
ALTER COLUMN "status" DROP NOT NULL;
