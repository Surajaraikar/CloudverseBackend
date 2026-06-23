/*
  Warnings:

  - Added the required column `recommenderInsightId` to the `recommendation_insight` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "recommendation_insight" ADD COLUMN     "recommenderInsightId" TEXT NOT NULL;
