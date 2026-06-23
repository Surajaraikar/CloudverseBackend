/*
  Warnings:

  - You are about to drop the column `containerNodeId` on the `container_persistent_volume_claim` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "container_persistent_volume_claim" DROP CONSTRAINT "container_persistent_volume_claim_containerNodeId_fkey";

-- AlterTable
ALTER TABLE "container_persistent_volume" ADD COLUMN     "resourceDataId" INTEGER,
ADD COLUMN     "resourceTypeId" INTEGER;

-- AlterTable
ALTER TABLE "container_persistent_volume_claim" DROP COLUMN "containerNodeId";

-- AddForeignKey
ALTER TABLE "container_persistent_volume" ADD CONSTRAINT "container_persistent_volume_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_persistent_volume_claim" ADD CONSTRAINT "container_persistent_volume_claim_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;
