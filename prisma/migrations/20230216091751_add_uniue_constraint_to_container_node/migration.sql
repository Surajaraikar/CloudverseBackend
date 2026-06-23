/*
  Warnings:

  - A unique constraint covering the columns `[containerId,name]` on the table `container_node` will be added. If there are existing duplicate values, this will fail.
  - Made the column `name` on table `container_node` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "container_node" ALTER COLUMN "name" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "container_node_containerId_name_key" ON "container_node"("containerId", "name");
