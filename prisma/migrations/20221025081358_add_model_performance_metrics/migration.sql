-- CreateEnum
CREATE TYPE "PerformanceMetricsTypeEnum" AS ENUM ('CPU_UTILIZATION', 'MEMORY_USAGE', 'NETWORK_IN', 'NETWORK_OUT', 'DISK_READ', 'DISK_WRITE');

-- CreateTable
CREATE TABLE "resource_metrics_5m" (
    "id" SERIAL NOT NULL,
    "label" TEXT,
    "type" "PerformanceMetricsTypeEnum" NOT NULL,
    "cloudId" TEXT NOT NULL,
    "datetime" TIMESTAMP(3) NOT NULL,
    "avgValue" DOUBLE PRECISION,
    "minValue" DOUBLE PRECISION,
    "maxValue" DOUBLE PRECISION,
    "unit" TEXT NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "regionId" TEXT,
    "jobInfoId" INTEGER NOT NULL,

    CONSTRAINT "resource_metrics_5m_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_5m_id_key" ON "resource_metrics_5m"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_5m_jobInfoId_cloudId_type_datetime_key" ON "resource_metrics_5m"("jobInfoId", "cloudId", "type", "datetime");

-- AddForeignKey
ALTER TABLE "resource_metrics_5m" ADD CONSTRAINT "resource_metrics_5m_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_5m" ADD CONSTRAINT "resource_metrics_5m_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
