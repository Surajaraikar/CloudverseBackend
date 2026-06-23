-- CreateTable
CREATE TABLE "common_service_mapping" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "commonServiceName" TEXT NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "common_service_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "common_service_mapping_id_key" ON "common_service_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "common_service_mapping_resourceDataId_commonServiceId_key" ON "common_service_mapping"("resourceDataId", "commonServiceId");

-- AddForeignKey
ALTER TABLE "common_service_mapping" ADD CONSTRAINT "common_service_mapping_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
