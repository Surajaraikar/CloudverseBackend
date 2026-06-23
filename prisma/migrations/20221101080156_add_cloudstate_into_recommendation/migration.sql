/*
  Warnings:

  - The values [ACKNOWLEDGED,UNKNOWN,SUCCEEDED,FAILED] on the enum `RecommendationState` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `cloudState` to the `recommendation` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
-- CREATE TYPE "CloudRecommendationState" AS ENUM ('ACTIVE', 'SUCCEEDED', 'FAILED', 'ACKNOWLEDGED', 'DISMISSED', 'UNKNOWN');

-- AlterEnum
-- BEGIN;
-- CREATE TYPE "RecommendationState_new" AS ENUM ('ACTIVE', 'DISMISSED');
-- ALTER TABLE "recommendation" ALTER COLUMN "state" TYPE "RecommendationState_new" USING ("state"::text::"RecommendationState_new");
-- ALTER TYPE "RecommendationState" RENAME TO "RecommendationState_old";
-- ALTER TYPE "RecommendationState_new" RENAME TO "RecommendationState";
-- DROP TYPE "RecommendationState_old";
-- COMMIT;


-- AlterTable
-- ALTER TABLE "recommendation" ADD COLUMN     "cloudState" "CloudRecommendationState" NOT NULL,
-- ADD COLUMN     "reason" TEXT;


-- Custom:

BEGIN;
ALTER TYPE "RecommendationState" RENAME TO "CloudRecommendationState";
CREATE TYPE "RecommendationState" AS ENUM ('ACTIVE', 'DISMISSED');
ALTER TABLE "recommendation" RENAME COLUMN "state" TO "cloudState";

ALTER TABLE "recommendation" ADD COLUMN     "state" "RecommendationState" NOT NULL,
ADD COLUMN     "reason" TEXT;
COMMIT;