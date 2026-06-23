/*
  Warnings:

  - You are about to drop the column `tagMappingId` on the `snapshot_tag_mapping` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "snapshot_tag_mapping" DROP CONSTRAINT "snapshot_tag_mapping_tagMappingId_fkey";

-- AlterTable
ALTER TABLE "snapshot_tag_mapping" DROP COLUMN "tagMappingId";
