/*
  Warnings:

  - You are about to drop the column `containerPodId` on the `container_persistent_volume_claim` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "container_persistent_volume_claim" DROP CONSTRAINT "container_persistent_volume_claim_containerPodId_fkey";

-- AlterTable
ALTER TABLE "container_persistent_volume_claim" DROP COLUMN "containerPodId";

-- CreateTable
CREATE TABLE "_ContainerPersistentVolumeClaimToContainerPod" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_ContainerPersistentVolumeClaimToContainerPod_AB_unique" ON "_ContainerPersistentVolumeClaimToContainerPod"("A", "B");

-- CreateIndex
CREATE INDEX "_ContainerPersistentVolumeClaimToContainerPod_B_index" ON "_ContainerPersistentVolumeClaimToContainerPod"("B");

-- AddForeignKey
ALTER TABLE "_ContainerPersistentVolumeClaimToContainerPod" ADD CONSTRAINT "_ContainerPersistentVolumeClaimToContainerPod_A_fkey" FOREIGN KEY ("A") REFERENCES "container_persistent_volume_claim"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContainerPersistentVolumeClaimToContainerPod" ADD CONSTRAINT "_ContainerPersistentVolumeClaimToContainerPod_B_fkey" FOREIGN KEY ("B") REFERENCES "container_pod"("id") ON DELETE CASCADE ON UPDATE CASCADE;
