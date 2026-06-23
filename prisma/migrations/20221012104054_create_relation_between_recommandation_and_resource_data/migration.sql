/*
  Warnings:

  - You are about to drop the column `resourceCloudId` on the `recommendation` table. All the data in the column will be lost.
  - You are about to drop the column `resourceName` on the `recommendation` table. All the data in the column will be lost.
  - Added the required column `resourceDataId` to the `recommendation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "recommendation" DROP COLUMN "resourceCloudId",
DROP COLUMN "resourceName",
ADD COLUMN     "resourceDataId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "recommendation" ADD CONSTRAINT "recommendation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
