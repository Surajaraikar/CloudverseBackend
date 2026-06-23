/*
  Warnings:

  - You are about to drop the column `cloudId` on the `Recommendation` table. All the data in the column will be lost.
  - Added the required column `resourceCloudId` to the `Recommendation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Recommendation" DROP COLUMN "cloudId",
ADD COLUMN     "resourceCloudId" TEXT NOT NULL;
