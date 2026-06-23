-- AlterTable
ALTER TABLE "recommender_insight" ADD COLUMN     "snapshotRecommendationId" INTEGER;

-- AlterTable
ALTER TABLE "threshold_result" ADD COLUMN     "snapshotRecommendationId" INTEGER;

-- CreateTable
CREATE TABLE "snapshot_recommendation" (
    "id" SERIAL NOT NULL,
    "recommendationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "title" TEXT,
    "description" TEXT,
    "provider" "CloudProvider" NOT NULL,
    "resourceDataId" INTEGER,
    "regionId" TEXT,
    "recommendationCloudId" TEXT NOT NULL,
    "priority" "RecommendationPriority",
    "potentialSaving" DOUBLE PRECISION,
    "currencyUnit" TEXT DEFAULT 'USD',
    "cloudState" "CloudRecommendationState",
    "state" "RecommendationState" NOT NULL,
    "errorState" "RecommendationState",
    "location" TEXT,
    "action" TEXT,
    "category" TEXT,
    "reason" TEXT,
    "durationInSecond" INTEGER,
    "lastRefreshTime" TIMESTAMP(3),
    "displayResourceConsoleUrl" TEXT,
    "resourceConsoleUrl" TEXT,
    "type" "RecommendationType" NOT NULL DEFAULT 'ASSET',
    "variant" JSONB,
    "subType" TEXT,
    "isCustom" BOOLEAN NOT NULL DEFAULT false,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "jobInfoId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_recommendation_id_key" ON "snapshot_recommendation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_recommendation_date_recommendationId_key" ON "snapshot_recommendation"("date", "recommendationId");

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_snapshotRecommendationId_fkey" FOREIGN KEY ("snapshotRecommendationId") REFERENCES "snapshot_recommendation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "threshold_result" ADD CONSTRAINT "threshold_result_snapshotRecommendationId_fkey" FOREIGN KEY ("snapshotRecommendationId") REFERENCES "snapshot_recommendation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_recommendation" ADD CONSTRAINT "snapshot_recommendation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_recommendation" ADD CONSTRAINT "snapshot_recommendation_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_recommendation" ADD CONSTRAINT "snapshot_recommendation_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
