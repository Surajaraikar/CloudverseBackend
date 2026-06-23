-- CreateTable
CREATE TABLE "snapshot_resource" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "resourceDataIds" INTEGER[],
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_resource_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_resource_id_key" ON "snapshot_resource"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_resource_orgId_date_key" ON "snapshot_resource"("orgId", "date");
