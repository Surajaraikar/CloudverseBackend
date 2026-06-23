/*
  Warnings:

  - The values [RECOMMENDATION_INSIGHT] on the enum `ResourceCategoryType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ResourceCategoryType_new" AS ENUM ('CLOUD_RESOURCE', 'CLOUD_COST', 'SYSTEM', 'RECOMMENDATION', 'RECOMMENDER_INSIGHT');
ALTER TABLE "resource_category" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "resource_category" ALTER COLUMN "type" TYPE "ResourceCategoryType_new" USING ("type"::text::"ResourceCategoryType_new");
ALTER TYPE "ResourceCategoryType" RENAME TO "ResourceCategoryType_old";
ALTER TYPE "ResourceCategoryType_new" RENAME TO "ResourceCategoryType";
DROP TYPE "ResourceCategoryType_old";
ALTER TABLE "resource_category" ALTER COLUMN "type" SET DEFAULT 'SYSTEM';
COMMIT;
