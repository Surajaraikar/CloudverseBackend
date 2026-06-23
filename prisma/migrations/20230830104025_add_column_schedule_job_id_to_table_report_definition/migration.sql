/*
  Warnings:

  - Added the required column `reportName` to the `report_instance` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "report_definition" ADD COLUMN     "scheduleJobId" INTEGER;

-- AlterTable
ALTER TABLE "report_instance" ADD COLUMN     "reportName" TEXT NOT NULL;
