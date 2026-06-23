/*
  Warnings:

  - A unique constraint covering the columns `[resourceDataId]` on the table `container` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "container_resourceDataId_key" ON "container"("resourceDataId");
