/*
  Warnings:

  - You are about to drop the column `accruedCost` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `cloudId` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `jobInfoId` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `regionId` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `resourceCreatedTime` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `resourceState` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `zoneId` on the `container` table. All the data in the column will be lost.
  - You are about to drop the column `containerId` on the `product_mapping` table. All the data in the column will be lost.
  - You are about to drop the column `containerId` on the `recommendation` table. All the data in the column will be lost.
  - You are about to drop the column `containerId` on the `recommender_insight` table. All the data in the column will be lost.
  - You are about to drop the column `containerId` on the `tag_mapping` table. All the data in the column will be lost.
  - Added the required column `resourceDataId` to the `container` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "container" DROP CONSTRAINT "container_jobInfoId_fkey";

-- DropForeignKey
ALTER TABLE "container" DROP CONSTRAINT "container_regionId_fkey";

-- DropForeignKey
ALTER TABLE "product_mapping" DROP CONSTRAINT "product_mapping_containerId_fkey";

-- DropForeignKey
ALTER TABLE "recommendation" DROP CONSTRAINT "recommendation_containerId_fkey";

-- DropForeignKey
ALTER TABLE "recommender_insight" DROP CONSTRAINT "recommender_insight_containerId_fkey";

-- DropForeignKey
ALTER TABLE "tag_mapping" DROP CONSTRAINT "tag_mapping_containerId_fkey";

-- AlterTable
ALTER TABLE "container" DROP COLUMN "accruedCost",
DROP COLUMN "cloudId",
DROP COLUMN "jobInfoId",
DROP COLUMN "regionId",
DROP COLUMN "resourceCreatedTime",
DROP COLUMN "resourceState",
DROP COLUMN "zoneId",
ADD COLUMN     "resourceDataId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "product_mapping" DROP COLUMN "containerId";

-- AlterTable
ALTER TABLE "recommendation" DROP COLUMN "containerId";

-- AlterTable
ALTER TABLE "recommender_insight" DROP COLUMN "containerId";

-- AlterTable
ALTER TABLE "tag_mapping" DROP COLUMN "containerId";

-- AddForeignKey
ALTER TABLE "container" ADD CONSTRAINT "container_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
