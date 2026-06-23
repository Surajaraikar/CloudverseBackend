/*
  Warnings:

  - You are about to drop the column `resourceDataIds` on the `snapshot_resource` table. All the data in the column will be lost.
  - Added the required column `cloudId` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourceDataId` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "snapshot_resource" DROP COLUMN "resourceDataIds",
ADD COLUMN     "cloudId" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "resourceDataId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "snapshot_resource" ADD CONSTRAINT "snapshot_resource_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
