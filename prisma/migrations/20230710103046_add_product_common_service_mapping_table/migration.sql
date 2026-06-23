-- AlterTable
ALTER TABLE "product_namespace_mapping" ADD COLUMN     "createdBy" INTEGER,
ADD COLUMN     "updatedBy" INTEGER;

-- AlterTable
ALTER TABLE "product_pod_mapping" ADD COLUMN     "createdBy" INTEGER,
ADD COLUMN     "updatedBy" INTEGER;

-- CreateTable
CREATE TABLE "product_common_service_mapping" (
    "id" SERIAL NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "product_common_service_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "product_common_service_mapping_id_key" ON "product_common_service_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "product_common_service_mapping_commonServiceId_productId_key" ON "product_common_service_mapping"("commonServiceId", "productId");
