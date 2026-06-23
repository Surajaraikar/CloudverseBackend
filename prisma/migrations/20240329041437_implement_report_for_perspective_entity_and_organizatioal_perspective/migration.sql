-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ReportDefinitionFilterType" ADD VALUE 'PERSPECTIVE_ENTITY';
ALTER TYPE "ReportDefinitionFilterType" ADD VALUE 'ORGANIZATIONAL_PERSPECTIVE';

-- CreateTable
CREATE TABLE "report_snapshot_perspective_entity" (
    "id" SERIAL NOT NULL,
    "perspectiveId" INTEGER,
    "perspectiveName" TEXT NOT NULL,
    "orgName" TEXT,
    "orgOwner" TEXT,
    "totalCost" DOUBLE PRECISION NOT NULL,
    "costUnit" TEXT NOT NULL DEFAULT 'USD',
    "reportInstanceId" INTEGER NOT NULL,
    "date" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "report_snapshot_perspective_entity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "report_snapshot_organizational_perspective" (
    "id" SERIAL NOT NULL,
    "perspectiveId" INTEGER,
    "totalCost" DOUBLE PRECISION NOT NULL,
    "costUnit" TEXT NOT NULL DEFAULT 'USD',
    "reportInstanceId" INTEGER NOT NULL,
    "date" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "report_snapshot_organizational_perspective_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "report_snapshot_perspective_entity_id_key" ON "report_snapshot_perspective_entity"("id");

-- CreateIndex
CREATE UNIQUE INDEX "report_snapshot_organizational_perspective_id_key" ON "report_snapshot_organizational_perspective"("id");

-- AddForeignKey
ALTER TABLE "report_snapshot_perspective_entity" ADD CONSTRAINT "report_snapshot_perspective_entity_reportInstanceId_fkey" FOREIGN KEY ("reportInstanceId") REFERENCES "report_instance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_snapshot_organizational_perspective" ADD CONSTRAINT "report_snapshot_organizational_perspective_reportInstanceI_fkey" FOREIGN KEY ("reportInstanceId") REFERENCES "report_instance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
