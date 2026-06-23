-- CreateTable
CREATE TABLE "cost_service" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "serviceName" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" TEXT,
    "credit" DOUBLE PRECISION DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_service_id_key" ON "cost_service"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_service_integrationId_date_key" ON "cost_service"("integrationId", "date");

-- AddForeignKey
ALTER TABLE "cost_service" ADD CONSTRAINT "cost_service_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
