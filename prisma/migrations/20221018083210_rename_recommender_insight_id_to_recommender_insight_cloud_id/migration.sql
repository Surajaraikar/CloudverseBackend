/*
  Warnings:

  - You are about to drop the column `recommenderInsightId` on the `recommendation_insight` table. All the data in the column will be lost.
  - Added the required column `recommenderInsightCloudId` to the `recommendation_insight` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "recommendation_insight" DROP COLUMN "recommenderInsightId",
ADD COLUMN     "recommenderInsightCloudId" TEXT NOT NULL;
