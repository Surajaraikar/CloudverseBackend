-- CreateTable
CREATE TABLE "cost_daily_average" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER,
    "cloudId" TEXT,
    "date" TIMESTAMP(3) NOT NULL,
    "sampleSize" INTEGER,
    "value" DOUBLE PRECISION,
    "valueInUsd" DOUBLE PRECISION,
    "forecast" DOUBLE PRECISION,
    "forecastInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_daily_average_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_average_id_key" ON "cost_daily_average"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_daily_average_resourceDataId_date_key" ON "cost_daily_average"("resourceDataId", "date");

-- AddForeignKey
ALTER TABLE "cost_daily_average" ADD CONSTRAINT "cost_daily_average_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE SET NULL ON UPDATE CASCADE;
