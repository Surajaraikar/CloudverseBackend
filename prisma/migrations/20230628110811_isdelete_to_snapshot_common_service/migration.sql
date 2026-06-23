-- AlterTable
ALTER TABLE "snapshot_common_service" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "snapshot_common_service_namespace" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "snapshot_common_service_pod" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;
