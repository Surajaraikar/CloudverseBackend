-- CreateTable
CREATE TABLE "aws_services_report" (
    "id" SERIAL NOT NULL,
    "service" TEXT NOT NULL,
    "specific_attributes" JSONB,
    "integrationId" INTEGER NOT NULL,
    "regionId" TEXT,
    "orgId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "aws_services_report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "aws_services_report_id_key" ON "aws_services_report"("id");

-- CreateIndex
CREATE UNIQUE INDEX "aws_services_report_service_integrationId_regionId_specific_key" ON "aws_services_report"("service", "integrationId", "regionId", "specific_attributes");

-- AddForeignKey
ALTER TABLE "aws_services_report" ADD CONSTRAINT "aws_services_report_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aws_services_report" ADD CONSTRAINT "aws_services_report_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;
