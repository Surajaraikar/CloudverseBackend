-- Rename table application_mapping to product_mapping
ALTER TABLE "application_mapping" RENAME TO "product_mapping";

-- AlterTable
ALTER TABLE "product_mapping" RENAME CONSTRAINT "application_mapping_pkey" TO "product_mapping_pkey";

-- RenameForeignKey
ALTER TABLE "product_mapping" RENAME CONSTRAINT "application_mapping_resourceDataId_fkey" TO "product_mapping_resourceDataId_fkey";

-- RenameIndex
ALTER INDEX "application_mapping_id_key" RENAME TO "product_mapping_id_key";

-- RenameIndex
ALTER INDEX "application_mapping_resourceDataId_applicationId_key" RENAME TO "product_mapping_resourceDataId_applicationId_key";

-- Rename column applicationId to productId
ALTER TABLE "product_mapping" 
RENAME COLUMN "applicationId" TO "productId";

-- Rename column applicationName to productName
ALTER TABLE "product_mapping" 
RENAME COLUMN "applicationName" TO "productName";

-- Rename UNIQUE INDEX 
ALTER INDEX "product_mapping_resourceDataId_applicationId_key" RENAME TO "product_mapping_resourceDataId_productId_key";

-- Rename enum ApplicationAssetType
ALTER TYPE "ApplicationAssetType" RENAME TO "ProductAssetType";