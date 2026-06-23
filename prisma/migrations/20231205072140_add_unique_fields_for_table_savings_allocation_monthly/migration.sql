/*
  Warnings:

  - A unique constraint covering the columns `[perspectiveId,perspectiveType,date]` on the table `savings_allocation_monthly` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "savings_allocation_monthly_perspectiveId_perspectiveType_da_key" ON "savings_allocation_monthly"("perspectiveId", "perspectiveType", "date");
