-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ResourceDataState" ADD VALUE 'BOUND';
ALTER TYPE "ResourceDataState" ADD VALUE 'UNBOUND';

-- AlterTable
ALTER TABLE "label_mapping" ADD COLUMN     "containerPersistentVolumeClaimId" INTEGER,
ADD COLUMN     "containerPersistentVolumeId" INTEGER;

-- CreateTable
CREATE TABLE "container_persistent_volume" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT,
    "name" TEXT NOT NULL,
    "capacity" TEXT NOT NULL,
    "storageClass" TEXT NOT NULL,
    "reclaimPolicy" TEXT NOT NULL,
    "accessModes" TEXT NOT NULL,
    "containerId" INTEGER,
    "resourceState" "ResourceDataState" NOT NULL DEFAULT 'UNKNOWN',
    "resourceCreatedTime" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "container_persistent_volume_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "container_persistent_volume_claim" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT,
    "name" TEXT NOT NULL,
    "capacity" TEXT NOT NULL,
    "storageClass" TEXT NOT NULL,
    "reclaimPolicy" TEXT NOT NULL,
    "accessModes" TEXT NOT NULL,
    "resourceState" "ResourceDataState" NOT NULL DEFAULT 'UNKNOWN',
    "containerId" INTEGER,
    "containerNodeId" INTEGER,
    "containerNamespaceId" INTEGER,
    "persistentVolumesId" INTEGER,
    "containerPodId" INTEGER,
    "resourceCreatedTime" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "container_persistent_volume_claim_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "container_persistent_volume_id_key" ON "container_persistent_volume"("id");

-- CreateIndex
CREATE UNIQUE INDEX "container_persistent_volume_claim_id_key" ON "container_persistent_volume_claim"("id");

-- AddForeignKey
ALTER TABLE "container_persistent_volume" ADD CONSTRAINT "container_persistent_volume_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_persistent_volume_claim" ADD CONSTRAINT "container_persistent_volume_claim_containerNodeId_fkey" FOREIGN KEY ("containerNodeId") REFERENCES "container_node"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_persistent_volume_claim" ADD CONSTRAINT "container_persistent_volume_claim_containerNamespaceId_fkey" FOREIGN KEY ("containerNamespaceId") REFERENCES "container_namespace"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_persistent_volume_claim" ADD CONSTRAINT "container_persistent_volume_claim_persistentVolumesId_fkey" FOREIGN KEY ("persistentVolumesId") REFERENCES "container_persistent_volume"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_persistent_volume_claim" ADD CONSTRAINT "container_persistent_volume_claim_containerPodId_fkey" FOREIGN KEY ("containerPodId") REFERENCES "container_pod"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerPersistentVolumeId_fkey" FOREIGN KEY ("containerPersistentVolumeId") REFERENCES "container_persistent_volume"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerPersistentVolumeClaimId_fkey" FOREIGN KEY ("containerPersistentVolumeClaimId") REFERENCES "container_persistent_volume_claim"("id") ON DELETE SET NULL ON UPDATE CASCADE;
