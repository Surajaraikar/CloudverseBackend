/*
  Warnings:

  - A unique constraint covering the columns `[date,integrationId,provider,type,name]` on the table `credit_discount_by_integration` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "credit_discount_by_integration_date_integrationId_provider__key";

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_by_integration_date_integrationId_provider__key" ON "credit_discount_by_integration"("date", "integrationId", "provider", "type", "name");
