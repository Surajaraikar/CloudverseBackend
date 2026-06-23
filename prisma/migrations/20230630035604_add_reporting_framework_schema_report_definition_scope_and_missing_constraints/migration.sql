/*
  Warnings:

  - Added the required column `costDiff` to the `report_instance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourcesCount` to the `report_instance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourcesDiff` to the `report_instance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalCost` to the `report_instance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reportInstanceId` to the `report_snapshot_asset` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ReportDefinitionFilterType" AS ENUM ('PROVIDER', 'ACCOUNT', 'REGION', 'AZ', 'CATEGORY', 'PRODUCT_PERSPECTIVE', 'CUSTOMER_PERSPECTIVE');

-- CreateEnum
CREATE TYPE "ReportDefinitionConditionOperator" AS ENUM ('IS', 'IS_NOT', 'CONTAINS', 'NOT_CONTAINS', 'IN', 'NOT_IN');

-- DropForeignKey
ALTER TABLE "report_instance" DROP CONSTRAINT "report_instance_reportId_fkey";

-- AlterTable
ALTER TABLE "report_instance" ADD COLUMN     "costDiff" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "resourcesCount" INTEGER NOT NULL,
ADD COLUMN     "resourcesDiff" INTEGER NOT NULL,
ADD COLUMN     "totalCost" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "report_snapshot_asset" ADD COLUMN     "reportInstanceId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "report_definition_scope_filter" (
    "id" SERIAL NOT NULL,
    "order" INTEGER,
    "type" "ReportDefinitionFilterType" NOT NULL,
    "operator" "ReportDefinitionConditionOperator" NOT NULL,
    "values" JSONB NOT NULL,
    "reportId" INTEGER NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "report_definition_scope_filter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "report_definition_scope_filter_id_key" ON "report_definition_scope_filter"("id");

-- AddForeignKey
ALTER TABLE "report_instance" ADD CONSTRAINT "report_instance_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "report_definition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_snapshot_asset" ADD CONSTRAINT "report_snapshot_asset_reportInstanceId_fkey" FOREIGN KEY ("reportInstanceId") REFERENCES "report_instance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_definition_scope_filter" ADD CONSTRAINT "report_definition_scope_filter_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "report_definition"("id") ON DELETE CASCADE ON UPDATE CASCADE;
