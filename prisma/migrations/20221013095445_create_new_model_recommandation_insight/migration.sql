-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "InstanceState" ADD VALUE 'DEALLOCATED';
ALTER TYPE "InstanceState" ADD VALUE 'DEALLOCATING';
ALTER TYPE "InstanceState" ADD VALUE 'CREATING';

-- AlterEnum
ALTER TYPE "RecommendationState" ADD VALUE 'UNKNOWN';

-- DropForeignKey
ALTER TABLE "recommendation" DROP CONSTRAINT "recommendation_resourceDataId_fkey";

-- AlterTable
ALTER TABLE "recommendation" ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "priority" DROP NOT NULL,
ALTER COLUMN "potentialSaving" DROP NOT NULL,
ALTER COLUMN "location" DROP NOT NULL,
ALTER COLUMN "resourceDataId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "recommendation_insight" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "description" TEXT,
    "category" TEXT,
    "state" TEXT,
    "insightSubtype" TEXT,
    "severity" TEXT,
    "variant" JSONB,
    "recommendationId" INTEGER NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recommendation_insight_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "recommendation_insight_id_key" ON "recommendation_insight"("id");

-- AddForeignKey
ALTER TABLE "recommendation" ADD CONSTRAINT "recommendation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation_insight" ADD CONSTRAINT "recommendation_insight_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "recommendation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
