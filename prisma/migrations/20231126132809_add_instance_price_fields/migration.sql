/*
  Warnings:

  - A unique constraint covering the columns `[name,provider,regionId,operatingSystem,tenancy]` on the table `instance_type_mapping` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "instance_type_mapping_name_provider_regionId_key";

-- AlterTable
ALTER TABLE "instance_type_mapping" ADD COLUMN     "operatingSystem" TEXT,
ADD COLUMN     "tenancy" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "instance_type_mapping_name_provider_regionId_operatingSyste_key" ON "instance_type_mapping"("name", "provider", "regionId", "operatingSystem", "tenancy");
