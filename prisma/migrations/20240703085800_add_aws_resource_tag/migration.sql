-- CreateTable
CREATE TABLE "aws_resource_tag" (
    "id" SERIAL NOT NULL,
    "resourceId" TEXT NOT NULL,
    "service" TEXT NOT NULL,
    "regionId" TEXT,
    "integrationId" INTEGER NOT NULL,
    "usageQuantity" INTEGER,
    "usageUnit" TEXT,
    "amountInUSD" DOUBLE PRECISION NOT NULL,
    "orgId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aws_resource_tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_AwsResourceTagToTag" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "aws_resource_tag_id_key" ON "aws_resource_tag"("id");

-- CreateIndex
CREATE UNIQUE INDEX "aws_resource_tag_date_integrationId_service_resourceId_regi_key" ON "aws_resource_tag"("date", "integrationId", "service", "resourceId", "regionId");

-- CreateIndex
CREATE UNIQUE INDEX "_AwsResourceTagToTag_AB_unique" ON "_AwsResourceTagToTag"("A", "B");

-- CreateIndex
CREATE INDEX "_AwsResourceTagToTag_B_index" ON "_AwsResourceTagToTag"("B");

-- AddForeignKey
ALTER TABLE "aws_resource_tag" ADD CONSTRAINT "aws_resource_tag_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "region_mapping"("regionId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aws_resource_tag" ADD CONSTRAINT "aws_resource_tag_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AwsResourceTagToTag" ADD CONSTRAINT "_AwsResourceTagToTag_A_fkey" FOREIGN KEY ("A") REFERENCES "aws_resource_tag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AwsResourceTagToTag" ADD CONSTRAINT "_AwsResourceTagToTag_B_fkey" FOREIGN KEY ("B") REFERENCES "tag"("id") ON DELETE CASCADE ON UPDATE CASCADE;
