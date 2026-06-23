-- AlterTable
ALTER TABLE "container_node" ADD COLUMN     "resourceTypeId" INTEGER;

-- AddForeignKey
ALTER TABLE "container_node" ADD CONSTRAINT "container_node_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE SET NULL ON UPDATE CASCADE;
