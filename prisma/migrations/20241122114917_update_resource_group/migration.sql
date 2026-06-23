/*
 Warnings:
 
 - You are about to drop the column `resourceGroupId` on the `resource_data` table. All the data in the column will be lost.
 - You are about to drop the column `groupId` on the `resource_group` table. All the data in the column will be lost.
 - You are about to drop the column `isDeleted` on the `resource_group` table. All the data in the column will be lost.
 - You are about to drop the column `name` on the `resource_group` table. All the data in the column will be lost.
 - A unique constraint covering the columns `[orgId,resourceGroupCode,provider]` on the table `resource_group` will be added. If there are existing duplicate values, this will fail.
 - Added the required column `orgId` to the `resource_group` table without a default value. This is not possible if the table is not empty.
 - Added the required column `resourceGroupCode` to the `resource_group` table without a default value. This is not possible if the table is not empty.
 - Added the required column `resourceGroupName` to the `resource_group` table without a default value. This is not possible if the table is not empty.
 - Changed the type of `provider` on the `resource_group` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
 
 */
-- Delete old data
DELETE FROM "resource_group"
where "createdAt" < '2024-12-05T00:00:00.000Z';
-- DropForeignKey
ALTER TABLE "resource_data" DROP CONSTRAINT "resource_data_resourceGroupId_fkey";
-- DropForeignKey
ALTER TABLE "resource_group" DROP CONSTRAINT "resource_group_integrationId_fkey";
-- AlterTable
ALTER TABLE "resource_data" DROP COLUMN "resourceGroupId";
-- AlterTable
ALTER TABLE "resource_group" DROP COLUMN "groupId",
  DROP COLUMN "isDeleted",
  DROP COLUMN "name",
  ADD COLUMN "orgId" INTEGER NOT NULL,
  ADD COLUMN "pullFromIntegrationId" INTEGER,
  ADD COLUMN "resourceGroupCode" TEXT NOT NULL,
  ADD COLUMN "resourceGroupName" TEXT NOT NULL,
  DROP COLUMN "provider",
  ADD COLUMN "provider" "CloudProvider" NOT NULL,
  ALTER COLUMN "integrationId" DROP NOT NULL;
-- CreateIndex
CREATE UNIQUE INDEX "resource_group_orgId_resourceGroupCode_provider_key" ON "resource_group"("orgId", "resourceGroupCode", "provider");