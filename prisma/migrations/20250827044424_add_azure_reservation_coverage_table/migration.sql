-- CreateTable
CREATE TABLE "azure_reservation_coverage_daily" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "totalReservationCost" DOUBLE PRECISION NOT NULL,
    "totalOnDemandCost" DOUBLE PRECISION NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "azure_reservation_coverage_daily_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "azure_reservation_coverage_daily_id_key" ON "azure_reservation_coverage_daily"("id");
