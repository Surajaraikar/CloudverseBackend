-- CreateTable
CREATE TABLE "resource_metrics_hourly" (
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

    CONSTRAINT "resource_metrics_hourly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_metrics_weekly" (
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

    CONSTRAINT "resource_metrics_weekly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_metrics_monthly" (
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

    CONSTRAINT "resource_metrics_monthly_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_hourly_id_key" ON "resource_metrics_hourly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_hourly_jobInfoId_cloudId_type_datetime_key" ON "resource_metrics_hourly"("jobInfoId", "cloudId", "type", "datetime");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_weekly_id_key" ON "resource_metrics_weekly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_weekly_jobInfoId_cloudId_type_datetime_key" ON "resource_metrics_weekly"("jobInfoId", "cloudId", "type", "datetime");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_monthly_id_key" ON "resource_metrics_monthly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_metrics_monthly_jobInfoId_cloudId_type_datetime_key" ON "resource_metrics_monthly"("jobInfoId", "cloudId", "type", "datetime");

-- AddForeignKey
ALTER TABLE "resource_metrics_hourly" ADD CONSTRAINT "resource_metrics_hourly_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_hourly" ADD CONSTRAINT "resource_metrics_hourly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_weekly" ADD CONSTRAINT "resource_metrics_weekly_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_weekly" ADD CONSTRAINT "resource_metrics_weekly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_monthly" ADD CONSTRAINT "resource_metrics_monthly_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_metrics_monthly" ADD CONSTRAINT "resource_metrics_monthly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
