/*
  Warnings:

  - The `region` column on the `report_snapshot_asset` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "report_snapshot_asset" ADD COLUMN     "resourceCreatedTime" TIMESTAMP(3),
DROP COLUMN "region",
ADD COLUMN     "region" JSONB;
