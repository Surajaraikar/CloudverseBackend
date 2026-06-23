-- CreateTable
CREATE TABLE "snapshot_product_common_service_mapping" (
    "id" SERIAL NOT NULL,
    "mappingId" INTEGER NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "snapshot_product_common_service_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_common_service_mapping_id_key" ON "snapshot_product_common_service_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_common_service_mapping_mappingId_date_key" ON "snapshot_product_common_service_mapping"("mappingId", "date");

-- AddForeignKey
ALTER TABLE "snapshot_product_common_service_mapping" ADD CONSTRAINT "snapshot_product_common_service_mapping_mappingId_fkey" FOREIGN KEY ("mappingId") REFERENCES "product_common_service_mapping"("id") ON DELETE CASCADE ON UPDATE CASCADE;
