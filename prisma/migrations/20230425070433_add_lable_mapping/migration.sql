-- CreateTable
CREATE TABLE "label_mapping" (
    "id" SERIAL NOT NULL,
    "tagId" INTEGER NOT NULL,
    "containerPodId" INTEGER NOT NULL,
    "containerNamespaceId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "label_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "label_mapping_id_key" ON "label_mapping"("id");

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerPodId_fkey" FOREIGN KEY ("containerPodId") REFERENCES "container_pod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_containerNamespaceId_fkey" FOREIGN KEY ("containerNamespaceId") REFERENCES "container_namespace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "label_mapping" ADD CONSTRAINT "label_mapping_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
