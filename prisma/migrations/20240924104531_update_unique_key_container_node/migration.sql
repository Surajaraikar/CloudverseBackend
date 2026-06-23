/*
  Warnings:

  - A unique constraint covering the columns `[containerId,name,isDeleted]` on the table `container_node` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "container_node_containerId_name_key";

-- CreateIndex
CREATE UNIQUE INDEX "container_node_containerId_name_isDeleted_key" ON "container_node"("containerId", "name", "isDeleted");
