-- AlterEnum
ALTER TYPE "TagType" ADD VALUE 'ACCOUNT';

-- CreateTable
CREATE TABLE "account_tag_mapping" (
    "id" SERIAL NOT NULL,
    "tagId" INTEGER NOT NULL,
    "integrationId" INTEGER NOT NULL,

    CONSTRAINT "account_tag_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "account_tag_mapping_id_key" ON "account_tag_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "account_tag_mapping_integrationId_tagId_key" ON "account_tag_mapping"("integrationId", "tagId");

-- AddForeignKey
ALTER TABLE "account_tag_mapping" ADD CONSTRAINT "account_tag_mapping_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_tag_mapping" ADD CONSTRAINT "account_tag_mapping_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
