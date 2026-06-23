/*
  Warnings:

  - A unique constraint covering the columns `[productId,resourceDataId,date]` on the table `snapshot_product_mapping` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[productId,namespaceId,date]` on the table `snapshot_product_namespace_mapping` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[productId,podId,date]` on the table `snapshot_product_pod_mapping` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_mapping_productId_resourceDataId_date_key" ON "snapshot_product_mapping"("productId", "resourceDataId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_namespace_mapping_productId_namespaceId_da_key" ON "snapshot_product_namespace_mapping"("productId", "namespaceId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_pod_mapping_productId_podId_date_key" ON "snapshot_product_pod_mapping"("productId", "podId", "date");
