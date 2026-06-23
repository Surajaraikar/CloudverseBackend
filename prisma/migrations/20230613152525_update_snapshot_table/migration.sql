/*
  Warnings:

  - A unique constraint covering the columns `[orgId,date,resourceDataId]` on the table `snapshot_resource` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `costDiff` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `costUnit` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dailyCost` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `integrationId` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourceState` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourceType` to the `snapshot_resource` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "snapshot_resource_orgId_date_key";

-- AlterTable
ALTER TABLE "snapshot_resource" ADD COLUMN     "costDiff" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "costUnit" "CurrencyUnit" NOT NULL,
ADD COLUMN     "dailyCost" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "integrationId" INTEGER NOT NULL,
ADD COLUMN     "resourceState" "ResourceDataState" NOT NULL,
ADD COLUMN     "resourceType" TEXT NOT NULL,
ALTER COLUMN "name" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_resource_orgId_date_resourceDataId_key" ON "snapshot_resource"("orgId", "date", "resourceDataId");

-- AddForeignKey
ALTER TABLE "snapshot_resource" ADD CONSTRAINT "snapshot_resource_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
