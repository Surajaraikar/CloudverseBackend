-- CreateTable
CREATE TABLE "anomaly_threshold_by_tenant" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "threshold_usd" DECIMAL(10,2) NOT NULL,
    "calculated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "anomaly_threshold_by_tenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_daily_pred_by_service" (
    "date" DATE NOT NULL,
    "predicted_cost" DECIMAL(18,2) NOT NULL,
    "service_name" VARCHAR(255) NOT NULL,
    "org_id" INTEGER NOT NULL,
    "predicted_usage" DECIMAL(18,2),
    "isanomaly" BOOLEAN DEFAULT false,
    "ai_insights" TEXT,
    "description" TEXT,
    "severity" VARCHAR(50),
    "createdat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cost_daily_pred_by_service_pkey" PRIMARY KEY ("org_id","service_name","date")
);

-- CreateIndex
CREATE UNIQUE INDEX "anomaly_threshold_by_tenant_orgId_key" ON "anomaly_threshold_by_tenant"("orgId");

-- CreateIndex
CREATE INDEX "idx_anomaly_threshold_orgid" ON "anomaly_threshold_by_tenant"("orgId");
