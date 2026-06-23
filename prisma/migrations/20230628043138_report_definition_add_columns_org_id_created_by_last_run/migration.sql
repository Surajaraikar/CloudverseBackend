/*
  Warnings:

  - Added the required column `createdBy` to the `report_definition` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orgId` to the `report_definition` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "report_definition" ADD COLUMN     "createdBy" INTEGER NOT NULL,
ADD COLUMN     "lastRun" TIMESTAMP(3),
ADD COLUMN     "orgId" INTEGER NOT NULL;
