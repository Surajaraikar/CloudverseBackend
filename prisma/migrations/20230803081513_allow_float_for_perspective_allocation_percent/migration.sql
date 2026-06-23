-- AlterTable
ALTER TABLE "product_common_service_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "product_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "product_namespace_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "product_pod_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "snapshot_product_common_service_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "snapshot_product_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "snapshot_product_namespace_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "snapshot_product_pod_mapping" ALTER COLUMN "percentValue" SET DATA TYPE DOUBLE PRECISION;
