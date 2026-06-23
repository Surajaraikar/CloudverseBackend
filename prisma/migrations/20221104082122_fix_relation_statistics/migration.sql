/*
  Warnings:

  - A unique constraint covering the columns `[integrationId,date,type]` on the table `statistic_daily` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "statistic_daily" DROP CONSTRAINT "statistic_daily_jobInfoId_fkey";

-- DropIndex
DROP INDEX "statistic_daily_jobInfoId_date_type_key";

-- AlterTable
ALTER TABLE "statistic_daily" ADD COLUMN     "integrationId" INTEGER,
ALTER COLUMN "jobInfoId" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "statistic_daily_integrationId_date_type_key" ON "statistic_daily"("integrationId", "date", "type");

-- AddForeignKey
ALTER TABLE "statistic_daily" ADD CONSTRAINT "statistic_daily_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;
