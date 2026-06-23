/*
  Warnings:

  - A unique constraint covering the columns `[serviceId,integrationId,orgId]` on the table `aws_services_report` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "aws_services_report" ADD COLUMN     "serviceId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "aws_services_report_serviceId_integrationId_orgId_key" ON "aws_services_report"("serviceId", "integrationId", "orgId");
