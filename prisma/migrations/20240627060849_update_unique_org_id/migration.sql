/*
  Warnings:

  - A unique constraint covering the columns `[orgId]` on the table `recommendation_apikey` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "recommendation_apikey_orgId_key" ON "recommendation_apikey"("orgId");
