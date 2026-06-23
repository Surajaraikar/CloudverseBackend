/*
  Warnings:

  - You are about to drop the `Recommendation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Recommendation" DROP CONSTRAINT "Recommendation_jobInfoId_fkey";

-- DropTable
DROP TABLE "Recommendation";

-- CreateTable
CREATE TABLE "recommendation" (
    "id" SERIAL NOT NULL,
    "description" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "resourceCloudId" TEXT NOT NULL,
    "recommendationCloudId" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "priority" "RecommendationPriority" NOT NULL,
    "potentialSaving" DOUBLE PRECISION NOT NULL,
    "currencyUnit" "CurrencyUnit",
    "state" "RecommendationState" NOT NULL,
    "location" TEXT NOT NULL,
    "action" TEXT,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jobInfoId" INTEGER NOT NULL,

    CONSTRAINT "recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "recommendation_id_key" ON "recommendation"("id");

-- AddForeignKey
ALTER TABLE "recommendation" ADD CONSTRAINT "recommendation_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
