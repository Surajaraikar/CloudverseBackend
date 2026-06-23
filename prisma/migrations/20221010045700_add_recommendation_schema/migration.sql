-- CreateEnum
CREATE TYPE "RecommendationPriority" AS ENUM ('HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "RecommendationState" AS ENUM ('ACTIVE', 'ACKNOWLEDGED', 'DISMISSED');

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" SERIAL NOT NULL,
    "description" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "cloudId" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "priority" "RecommendationPriority" NOT NULL,
    "potentialSaving" DOUBLE PRECISION NOT NULL,
    "currencyUnit" "CurrencyUnit",
    "state" "RecommendationState" NOT NULL,
    "location" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jobInfoId" INTEGER NOT NULL,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Recommendation_id_key" ON "Recommendation"("id");

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
