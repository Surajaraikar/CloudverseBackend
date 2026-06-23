-- CreateTable
CREATE TABLE "container_pod" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "containerId" INTEGER,
    "containerNodeId" INTEGER,
    "containerNamespaceId" INTEGER,
    "resourceCreatedTime" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "container_pod_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "container_pod_id_key" ON "container_pod"("id");

-- AddForeignKey
ALTER TABLE "container_pod" ADD CONSTRAINT "container_pod_containerNodeId_fkey" FOREIGN KEY ("containerNodeId") REFERENCES "container_node"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "container_pod" ADD CONSTRAINT "container_pod_containerNamespaceId_fkey" FOREIGN KEY ("containerNamespaceId") REFERENCES "container_namespace"("id") ON DELETE SET NULL ON UPDATE CASCADE;
