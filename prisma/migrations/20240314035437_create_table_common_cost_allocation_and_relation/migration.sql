-- CreateTable
CREATE TABLE "common_cost_allocation" (
    "id" SERIAL NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "isApplied" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "lastAppliedDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "common_cost_allocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "perspective_to_common_cost_allocation" (
    "id" SERIAL NOT NULL,
    "perspectiveId" INTEGER NOT NULL,
    "commonCostAllocationId" INTEGER NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "perspective_to_common_cost_allocation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "common_cost_allocation_id_key" ON "common_cost_allocation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "common_cost_allocation_commonServiceId_date_key" ON "common_cost_allocation"("commonServiceId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "perspective_to_common_cost_allocation_id_key" ON "perspective_to_common_cost_allocation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "perspective_to_common_cost_allocation_commonCostAllocationI_key" ON "perspective_to_common_cost_allocation"("commonCostAllocationId", "perspectiveId");

-- AddForeignKey
ALTER TABLE "perspective_to_common_cost_allocation" ADD CONSTRAINT "perspective_to_common_cost_allocation_commonCostAllocation_fkey" FOREIGN KEY ("commonCostAllocationId") REFERENCES "common_cost_allocation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
