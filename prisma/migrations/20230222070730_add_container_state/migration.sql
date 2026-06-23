-- AlterTable
ALTER TABLE "container_namespace" ADD COLUMN     "resourceState" "ResourceDataState" NOT NULL DEFAULT 'UNKNOWN';

-- AlterTable
ALTER TABLE "container_pod" ADD COLUMN     "resourceState" "ResourceDataState" NOT NULL DEFAULT 'UNKNOWN';
