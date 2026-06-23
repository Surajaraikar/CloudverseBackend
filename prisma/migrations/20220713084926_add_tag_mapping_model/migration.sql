-- CreateTable
CREATE TABLE "tag_mapping" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "tagId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tag_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tag_mapping_id_key" ON "tag_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "tag_mapping_resourceDataId_tagId_key" ON "tag_mapping"("resourceDataId", "tagId");

-- AddForeignKey
ALTER TABLE "tag_mapping" ADD CONSTRAINT "tag_mapping_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tag_mapping" ADD CONSTRAINT "tag_mapping_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
