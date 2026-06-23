-- CreateTable
CREATE TABLE "aws_cost_by_services" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "orgId" INTEGER NOT NULL,
    "service" TEXT NOT NULL,
    "cost" DOUBLE PRECISION,
    "tagId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "aws_cost_by_services_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aws_cloud_watch_report" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "logGroup" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "project" TEXT NOT NULL,
    "longSize" BIGINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "aws_cloud_watch_report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "aws_cost_by_services_id_key" ON "aws_cost_by_services"("id");

-- CreateIndex
CREATE UNIQUE INDEX "aws_cost_by_services_date_integrationId_service_tagId_key" ON "aws_cost_by_services"("date", "integrationId", "service", "tagId");

-- CreateIndex
CREATE UNIQUE INDEX "aws_cloud_watch_report_id_key" ON "aws_cloud_watch_report"("id");

-- AddForeignKey
ALTER TABLE "aws_cost_by_services" ADD CONSTRAINT "aws_cost_by_services_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aws_cost_by_services" ADD CONSTRAINT "aws_cost_by_services_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aws_cloud_watch_report" ADD CONSTRAINT "aws_cloud_watch_report_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
