/*
  Warnings:

  - Added the required column `regionName` to the `filter_region` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "filter_region" ADD COLUMN     "regionName" TEXT NOT NULL;
