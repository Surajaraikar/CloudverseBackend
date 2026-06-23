-- CreateTable
CREATE TABLE "snapshot_product_mapping" (
    "id" SERIAL NOT NULL,
    "productId" INTEGER NOT NULL,
    "productName" TEXT NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "snapshot_product_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "snapshot_product_namespace_mapping" (
    "id" SERIAL NOT NULL,
    "namespaceId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "snapshot_product_namespace_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "snapshot_product_pod_mapping" (
    "id" SERIAL NOT NULL,
    "podId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "snapshot_product_pod_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_mapping_id_key" ON "snapshot_product_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_namespace_mapping_id_key" ON "snapshot_product_namespace_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_product_pod_mapping_id_key" ON "snapshot_product_pod_mapping"("id");

-- AddForeignKey
ALTER TABLE "snapshot_product_mapping" ADD CONSTRAINT "snapshot_product_mapping_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_product_namespace_mapping" ADD CONSTRAINT "snapshot_product_namespace_mapping_namespaceId_fkey" FOREIGN KEY ("namespaceId") REFERENCES "container_namespace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "snapshot_product_pod_mapping" ADD CONSTRAINT "snapshot_product_pod_mapping_podId_fkey" FOREIGN KEY ("podId") REFERENCES "container_pod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
