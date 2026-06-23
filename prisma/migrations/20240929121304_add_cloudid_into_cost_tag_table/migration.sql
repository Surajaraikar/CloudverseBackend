/*
  Warnings:

  - Added the required column `cloudId` to the `cost_tag` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cost_tag" ADD COLUMN     "cloudId" TEXT NOT NULL;
