-- DropForeignKey
ALTER TABLE "label_mapping" DROP CONSTRAINT "label_mapping_containerNamespaceId_fkey";

-- DropForeignKey
ALTER TABLE "label_mapping" DROP CONSTRAINT "label_mapping_containerPodId_fkey";

-- AlterTable
ALTER TABLE "label_mapping" ALTER COLUMN "containerPodId" DROP NOT NULL,
ALTER COLUMN "containerNamespaceId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerPodId_fkey" FOREIGN KEY ("containerPodId") REFERENCES "container_pod"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerNamespaceId_fkey" FOREIGN KEY ("containerNamespaceId") REFERENCES "container_namespace"("id") ON DELETE SET NULL ON UPDATE CASCADE;
