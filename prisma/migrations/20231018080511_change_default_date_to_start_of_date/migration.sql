-- AlterTable
ALTER TABLE "snapshot_organization_tag_condition" ALTER COLUMN "date" SET DEFAULT DATE_TRUNC('milliseconds', current_date::timestamp);
