/*
  Warnings:

  - You are about to drop the `recommendation_insight` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "recommendation_insight" DROP CONSTRAINT "recommendation_insight_jobInfoId_fkey";

-- DropForeignKey
ALTER TABLE "recommendation_insight" DROP CONSTRAINT "recommendation_insight_recommendationId_fkey";

-- DropTable
DROP TABLE "recommendation_insight";

-- CreateTable
CREATE TABLE "recommender_insight" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "description" TEXT,
    "category" TEXT,
    "state" TEXT,
    "insightSubtype" TEXT,
    "severity" TEXT,
    "location" TEXT,
    "variant" JSONB,
    "recommenderInsightCloudId" TEXT NOT NULL,
    "recommendationId" INTEGER,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jobInfoId" INTEGER NOT NULL,

    CONSTRAINT "recommender_insight_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "recommender_insight_id_key" ON "recommender_insight"("id");

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "recommendation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
