-- CreateEnum
CREATE TYPE "RecommendationType" AS ENUM ('ASSET', 'ACCOUNT');

-- AlterTable
ALTER TABLE "recommendation" ADD COLUMN     "type" "RecommendationType" NOT NULL DEFAULT 'ASSET';

-- UpdateData
UPDATE "recommendation" SET "type" = 'ACCOUNT' WHERE "resourceDataId" IS NULL;