-- CreateTable
CREATE TABLE "product_namespace_mapping" (
    "id" SERIAL NOT NULL,
    "namespaceId" INTEGER NOT NULL,
    "perspectiveType" "PerspectiveType" DEFAULT 'PRODUCT',
    "orgId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "assetType" "ProductAssetType" NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "product_namespace_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_pod_mapping" (
    "id" SERIAL NOT NULL,
    "podId" INTEGER NOT NULL,
    "perspectiveType" "PerspectiveType" DEFAULT 'PRODUCT',
    "orgId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "assetType" "ProductAssetType" NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "product_pod_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "product_namespace_mapping_id_key" ON "product_namespace_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "product_namespace_mapping_namespaceId_productId_key" ON "product_namespace_mapping"("namespaceId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "product_pod_mapping_id_key" ON "product_pod_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "product_pod_mapping_podId_productId_key" ON "product_pod_mapping"("podId", "productId");

-- AddForeignKey
ALTER TABLE "product_namespace_mapping" ADD CONSTRAINT "product_namespace_mapping_namespaceId_fkey" FOREIGN KEY ("namespaceId") REFERENCES "container_namespace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_pod_mapping" ADD CONSTRAINT "product_pod_mapping_podId_fkey" FOREIGN KEY ("podId") REFERENCES "container_pod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
