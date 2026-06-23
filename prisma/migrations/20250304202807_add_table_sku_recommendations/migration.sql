-- CreateTable
CREATE TABLE "sku_region_recommendation" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "instanceType" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "currentRegion" TEXT NOT NULL,
    "currentPrice" DOUBLE PRECISION NOT NULL,
    "recommendedRegion" TEXT NOT NULL,
    "recommendedPrice" DOUBLE PRECISION NOT NULL,
    "savings" DOUBLE PRECISION NOT NULL,
    "savingsPercentage" DOUBLE PRECISION NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sku_region_recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sku_provider_recommendation" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "instanceType" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "currentProvider" "CloudProvider" NOT NULL,
    "currentPrice" DOUBLE PRECISION NOT NULL,
    "recommendedProvider" "CloudProvider" NOT NULL,
    "recommendedInstance" TEXT NOT NULL,
    "recommendedPrice" DOUBLE PRECISION NOT NULL,
    "savings" DOUBLE PRECISION NOT NULL,
    "savingsPercentage" DOUBLE PRECISION NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sku_provider_recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sku_platform_recommendation" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "instanceType" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "currentPlatform" TEXT NOT NULL,
    "currentPrice" DOUBLE PRECISION NOT NULL,
    "recommendedPlatform" TEXT NOT NULL,
    "processor" TEXT NOT NULL,
    "recommendedPrice" DOUBLE PRECISION NOT NULL,
    "savings" DOUBLE PRECISION NOT NULL,
    "savingsPercentage" DOUBLE PRECISION NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sku_platform_recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "sku_region_recommendation_id_key" ON "sku_region_recommendation"("id");

-- CreateIndex
CREATE INDEX "sku_region_recommendation_orgId_idx" ON "sku_region_recommendation"("orgId");

-- CreateIndex
CREATE INDEX "sku_region_recommendation_integrationId_idx" ON "sku_region_recommendation"("integrationId");

-- CreateIndex
CREATE UNIQUE INDEX "sku_provider_recommendation_id_key" ON "sku_provider_recommendation"("id");

-- CreateIndex
CREATE INDEX "sku_provider_recommendation_orgId_idx" ON "sku_provider_recommendation"("orgId");

-- CreateIndex
CREATE INDEX "sku_provider_recommendation_integrationId_idx" ON "sku_provider_recommendation"("integrationId");

-- CreateIndex
CREATE UNIQUE INDEX "sku_platform_recommendation_id_key" ON "sku_platform_recommendation"("id");

-- CreateIndex
CREATE INDEX "sku_platform_recommendation_orgId_idx" ON "sku_platform_recommendation"("orgId");

-- CreateIndex
CREATE INDEX "sku_platform_recommendation_integrationId_idx" ON "sku_platform_recommendation"("integrationId");

-- AddForeignKey
ALTER TABLE "sku_region_recommendation" ADD CONSTRAINT "sku_region_recommendation_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sku_provider_recommendation" ADD CONSTRAINT "sku_provider_recommendation_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sku_platform_recommendation" ADD CONSTRAINT "sku_platform_recommendation_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;
