-- CreateTable
CREATE TABLE "cost_daily_by_common_service_drilldown" (
    "id" SERIAL NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "drilldownId" INTEGER,
    "provider" TEXT NOT NULL,
    "orgId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "actualCostInUsd" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_common_service_drilldown_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_common_service_drilldown_id_key" ON "cost_daily_by_common_service_drilldown"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_common_service_drilldown_commonServiceId_date_key" ON "cost_daily_by_common_service_drilldown"("commonServiceId", "date", "drilldownId", "provider");

-- AddForeignKey
ALTER TABLE "cost_daily_by_common_service_drilldown" ADD CONSTRAINT "cost_daily_by_common_service_drilldown_drilldownId_fkey" FOREIGN KEY ("drilldownId") REFERENCES "resource_drilldown"("id") ON DELETE SET NULL ON UPDATE CASCADE;
