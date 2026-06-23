-- CreateTable
CREATE TABLE "cost_prediction_daily" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_prediction_daily_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_prediction_daily_id_key" ON "cost_prediction_daily"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_prediction_daily_resourceDataId_date_key" ON "cost_prediction_daily"("resourceDataId", "date");

-- AddForeignKey
ALTER TABLE "cost_prediction_daily" ADD CONSTRAINT "cost_prediction_daily_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
