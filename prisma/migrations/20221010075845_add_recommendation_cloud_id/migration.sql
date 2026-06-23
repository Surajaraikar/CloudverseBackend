/*
  Warnings:

  - Added the required column `recommendationCloudId` to the `Recommendation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Recommendation" ADD COLUMN     "recommendationCloudId" TEXT NOT NULL;
