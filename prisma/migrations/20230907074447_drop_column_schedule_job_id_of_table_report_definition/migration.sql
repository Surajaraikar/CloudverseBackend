/*
  Warnings:

  - You are about to drop the column `scheduleJobId` on the `report_definition` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "report_definition" DROP COLUMN "scheduleJobId";
