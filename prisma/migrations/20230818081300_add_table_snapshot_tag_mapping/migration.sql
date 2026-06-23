/*
  Warnings:

  - The values [UPTIME] on the enum `ReportCategoryType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ReportCategoryType_new" AS ENUM ('UNTAGGED_ASSETS', 'NEW_ASSETS', 'UPTIME_ASSETS', 'PERSPECTIVE');
ALTER TABLE "report_definition" ALTER COLUMN "category" TYPE "ReportCategoryType_new" USING ("category"::text::"ReportCategoryType_new");
ALTER TYPE "ReportCategoryType" RENAME TO "ReportCategoryType_old";
ALTER TYPE "ReportCategoryType_new" RENAME TO "ReportCategoryType";
DROP TYPE "ReportCategoryType_old";
COMMIT;

-- CreateTable
CREATE TABLE "snapshot_tag_mapping" (
    "id" SERIAL NOT NULL,
    "tagMappingId" INTEGER NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "tagId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_tag_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_tag_mapping_id_key" ON "snapshot_tag_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_tag_mapping_resourceDataId_tagId_date_key" ON "snapshot_tag_mapping"("resourceDataId", "tagId", "date");

-- AddForeignKey
ALTER TABLE "snapshot_tag_mapping" ADD CONSTRAINT "snapshot_tag_mapping_tagMappingId_fkey" FOREIGN KEY ("tagMappingId") REFERENCES "tag_mapping"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_tag_mapping" ADD CONSTRAINT "snapshot_tag_mapping_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_tag_mapping" ADD CONSTRAINT "snapshot_tag_mapping_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
