-- CreateTable
CREATE TABLE "cost_daily_usage_type" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "usageType" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION NOT NULL,
    "currencyUnit" TEXT NOT NULL,
    "group" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_usage_type_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_usage_type_id_key" ON "cost_daily_usage_type"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_usage_type_integrationId_date_usageType_key" ON "cost_daily_usage_type"("integrationId", "date", "usageType");

-- AddForeignKey
ALTER TABLE "cost_daily_usage_type" ADD CONSTRAINT "cost_daily_usage_type_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
