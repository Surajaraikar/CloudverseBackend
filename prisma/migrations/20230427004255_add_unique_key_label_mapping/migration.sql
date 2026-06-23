/*
  Warnings:

  - You are about to drop the column `createdBy` on the `product_namespace_mapping` table. All the data in the column will be lost.
  - You are about to drop the column `updatedBy` on the `product_namespace_mapping` table. All the data in the column will be lost.
  - You are about to drop the column `createdBy` on the `product_pod_mapping` table. All the data in the column will be lost.
  - You are about to drop the column `updatedBy` on the `product_pod_mapping` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[tagId,containerPodId,containerNamespaceId]` on the table `label_mapping` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "product_namespace_mapping" DROP COLUMN "createdBy",
DROP COLUMN "updatedBy";

-- AlterTable
ALTER TABLE "product_pod_mapping" DROP COLUMN "createdBy",
DROP COLUMN "updatedBy";

-- CreateIndex
CREATE UNIQUE INDEX "label_mapping_tagId_containerPodId_containerNamespaceId_key" ON "label_mapping"("tagId", "containerPodId", "containerNamespaceId");
