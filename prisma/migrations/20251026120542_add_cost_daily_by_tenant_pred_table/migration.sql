-- CreateTable
CREATE TABLE "cost_daily_by_tenant_pred" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "predictedCostInUsd" DOUBLE PRECISION,
    "standardDeviation" DOUBLE PRECISION,
    "lowerControlLimit" DOUBLE PRECISION,
    "upperControlLimit" DOUBLE PRECISION,
    "isAnomaly" BOOLEAN,
    "date" TIMESTAMP(3) NOT NULL,
    "sampleSize" INTEGER,
    "averageInUsd" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_by_tenant_pred_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_tenant_pred_id_key" ON "cost_daily_by_tenant_pred"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_by_tenant_pred_orgId_date_key" ON "cost_daily_by_tenant_pred"("orgId", "date");
