-- CreateTable
CREATE TABLE "sub_org_account_mapping" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,

    CONSTRAINT "sub_org_account_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "sub_org_account_mapping_id_key" ON "sub_org_account_mapping"("id");

-- AddForeignKey
ALTER TABLE "sub_org_account_mapping" ADD CONSTRAINT "sub_org_account_mapping_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
