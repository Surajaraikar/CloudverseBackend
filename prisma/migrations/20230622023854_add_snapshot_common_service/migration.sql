-- CreateTable
CREATE TABLE "snapshot_common_service" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "commonServiceName" TEXT NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_common_service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_id_key" ON "snapshot_common_service"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_resourceDataId_commonServiceId_key" ON "snapshot_common_service"("resourceDataId", "commonServiceId");

-- AddForeignKey
ALTER TABLE "snapshot_common_service" ADD CONSTRAINT "snapshot_common_service_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
