-- CreateTable
CREATE TABLE "savings_allocation_monthly" (
    "id" SERIAL NOT NULL,
    "perspectiveId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "perspectiveType" "PerspectiveType" NOT NULL,
    "allocatedValue" DOUBLE PRECISION NOT NULL,
    "allocatedUnit" TEXT NOT NULL,
    "criteriaType" TEXT NOT NULL,
    "currencyUnit" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "savings_allocation_monthly_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "savings_allocation_monthly_id_key" ON "savings_allocation_monthly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "savings_allocation_monthly_perspectiveId_perspectiveType_da_key" ON "savings_allocation_monthly"("perspectiveId", "perspectiveType", "date");
