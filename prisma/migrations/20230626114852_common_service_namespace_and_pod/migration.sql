-- CreateTable
CREATE TABLE "snapshot_common_service_namespace" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "commonServiceName" TEXT NOT NULL,
    "namespaceId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_common_service_namespace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "snapshot_common_service_pod" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "commonServiceName" TEXT NOT NULL,
    "podId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snapshot_common_service_pod_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_namespace_id_key" ON "snapshot_common_service_namespace"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_namespace_namespaceId_commonService_key" ON "snapshot_common_service_namespace"("namespaceId", "commonServiceId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_pod_id_key" ON "snapshot_common_service_pod"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_common_service_pod_podId_commonServiceId_date_key" ON "snapshot_common_service_pod"("podId", "commonServiceId", "date");

-- AddForeignKey
ALTER TABLE "common_service_pod_mapping" ADD CONSTRAINT "common_service_pod_mapping_podId_fkey" FOREIGN KEY ("podId") REFERENCES "container_pod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "common_service_namespace_mapping" ADD CONSTRAINT "common_service_namespace_mapping_namespaceId_fkey" FOREIGN KEY ("namespaceId") REFERENCES "container_namespace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_common_service_namespace" ADD CONSTRAINT "snapshot_common_service_namespace_namespaceId_fkey" FOREIGN KEY ("namespaceId") REFERENCES "container_namespace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_common_service_pod" ADD CONSTRAINT "snapshot_common_service_pod_podId_fkey" FOREIGN KEY ("podId") REFERENCES "container_pod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
