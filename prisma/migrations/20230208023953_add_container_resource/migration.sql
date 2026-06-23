-- AlterTable
ALTER TABLE "product_mapping" ADD COLUMN     "containerId" INTEGER;

-- AlterTable
ALTER TABLE "recommendation" ADD COLUMN     "containerId" INTEGER;

-- AlterTable
ALTER TABLE "recommender_insight" ADD COLUMN     "containerId" INTEGER;

-- AlterTable
ALTER TABLE "tag_mapping" ADD COLUMN     "containerId" INTEGER;

-- CreateTable
CREATE TABLE "container" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "name" TEXT,
    "jobInfoId" INTEGER NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "resourceState" "ResourceDataState" NOT NULL DEFAULT 'UNKNOWN',
    "resourceCreatedTime" TIMESTAMP(3),
    "regionId" TEXT,
    "zoneId" TEXT,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "accruedCost" DOUBLE PRECISION,

    CONSTRAINT "container_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "container_node" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "name" TEXT,
    "containerId" INTEGER,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "accruedCost" DOUBLE PRECISION,

    CONSTRAINT "container_node_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "container_id_key" ON "container"("id");

-- CreateIndex
CREATE UNIQUE INDEX "container_node_id_key" ON "container_node"("id");

-- AddForeignKey
ALTER TABLE "container" ADD CONSTRAINT "container_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container" ADD CONSTRAINT "container_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_node" ADD CONSTRAINT "container_node_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tag_mapping" ADD CONSTRAINT "tag_mapping_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_mapping" ADD CONSTRAINT "product_mapping_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation" ADD CONSTRAINT "recommendation_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommender_insight" ADD CONSTRAINT "recommender_insight_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "container"("id") ON DELETE SET NULL ON UPDATE CASCADE;
