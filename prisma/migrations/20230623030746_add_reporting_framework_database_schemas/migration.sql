-- CreateEnum
CREATE TYPE "ReportCategoryType" AS ENUM ('UNTAGGED_ASSETS', 'NEW_ASSETS', 'UPTIME', 'PERSPECTIVE');

-- CreateEnum
CREATE TYPE "ReportGranularityType" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY');

-- CreateEnum
CREATE TYPE "ReportType" AS ENUM ('CSV', 'PDF');

-- CreateTable
CREATE TABLE "report_definition" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "category" "ReportCategoryType" NOT NULL,
    "scheduled" BOOLEAN NOT NULL DEFAULT true,
    "granularity" "ReportGranularityType",
    "expiryDate" TIMESTAMP(3),
    "type" "ReportType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "report_definition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "report_instance" (
    "id" SERIAL NOT NULL,
    "reportId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "report_instance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "report_snapshot_asset" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "region" TEXT,
    "category" "ResourceCategoryType" NOT NULL,
    "totalCost" DOUBLE PRECISION NOT NULL,
    "costUnit" TEXT NOT NULL,
    "status" "ResourceDataState" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "report_snapshot_asset_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "report_definition_id_key" ON "report_definition"("id");

-- CreateIndex
CREATE UNIQUE INDEX "report_instance_id_key" ON "report_instance"("id");

-- CreateIndex
CREATE UNIQUE INDEX "report_snapshot_asset_id_key" ON "report_snapshot_asset"("id");

-- AddForeignKey
ALTER TABLE "report_instance" ADD CONSTRAINT "report_instance_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "report_definition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_snapshot_asset" ADD CONSTRAINT "report_snapshot_asset_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
