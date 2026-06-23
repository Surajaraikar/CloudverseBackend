-- CreateTable
CREATE TABLE "utilization_chart" (
    "id" SERIAL NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "resourceTypeId" INTEGER NOT NULL,
    "chart" "PerformanceMetricsTypeEnum" NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "sort" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "utilization_chart_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "utilization_chart_id_key" ON "utilization_chart"("id");

-- CreateIndex
CREATE UNIQUE INDEX "utilization_chart_provider_resourceTypeId_chart_key" ON "utilization_chart"("provider", "resourceTypeId", "chart");

-- AddForeignKey
ALTER TABLE "utilization_chart" ADD CONSTRAINT "utilization_chart_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
