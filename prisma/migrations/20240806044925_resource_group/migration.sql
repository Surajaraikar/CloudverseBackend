-- AlterTable
ALTER TABLE "resource_data" ADD COLUMN     "resourceGroupId" INTEGER;

-- CreateTable
CREATE TABLE "resource_group" (
    "id" SERIAL NOT NULL,
    "groupId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "provider" TEXT NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "resource_group_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "resource_group_id_key" ON "resource_group"("id");

-- AddForeignKey
ALTER TABLE "resource_group" ADD CONSTRAINT "resource_group_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_data" ADD CONSTRAINT "resource_data_resourceGroupId_fkey" FOREIGN KEY ("resourceGroupId") REFERENCES "resource_group"("id") ON DELETE SET NULL ON UPDATE CASCADE;
