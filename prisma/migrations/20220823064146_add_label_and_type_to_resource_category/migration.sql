-- CreateEnum
CREATE TYPE "ResourceCategoryType" AS ENUM ('CLOUD_RESOURCE', 'CLOUD_COST', 'SYSTEM');

-- AlterTable
ALTER TABLE "resource_category" ADD COLUMN     "label" TEXT,
ADD COLUMN     "type" "ResourceCategoryType" NOT NULL DEFAULT E'SYSTEM';
