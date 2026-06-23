/*
  Warnings:

  - Added the required column `commonServiceName` to the `common_service_namespace_mapping` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commonServiceName` to the `common_service_pod_mapping` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "common_service_namespace_mapping" ADD COLUMN     "commonServiceName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "common_service_pod_mapping" ADD COLUMN     "commonServiceName" TEXT NOT NULL;
