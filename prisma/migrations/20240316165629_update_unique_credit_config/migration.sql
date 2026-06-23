/*
  Warnings:

  - A unique constraint covering the columns `[date,orgId,perspectiveId,creditDiscountId]` on the table `credit_discount_config` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "credit_discount_config_date_orgId_perspectiveId_key";

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_config_date_orgId_perspectiveId_creditDisco_key" ON "credit_discount_config"("date", "orgId", "perspectiveId", "creditDiscountId");
