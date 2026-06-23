/*
  Warnings:

  - You are about to drop the column `percentValue` on the `common_service_mapping` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "common_service_mapping" DROP COLUMN "percentValue";

-- CreateTable
CREATE TABLE "common_service_pod_mapping" (
    "id" SERIAL NOT NULL,
    "podId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "common_service_pod_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "common_service_namespace_mapping" (
    "id" SERIAL NOT NULL,
    "namespaceId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "commonServiceId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "common_service_namespace_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "common_service_pod_mapping_id_key" ON "common_service_pod_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "common_service_namespace_mapping_id_key" ON "common_service_namespace_mapping"("id");
