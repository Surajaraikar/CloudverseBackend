-- CreateEnum
CREATE TYPE "ApplicationAssetType" AS ENUM ('SHARED', 'DEDICATED');

-- CreateEnum
CREATE TYPE "FilterType" AS ENUM ('TENANT', 'DEPARTMENT', 'PROVIDER', 'ACCOUNT', 'REGION', 'AZ', 'CATEGORY', 'APPLICATION', 'ASSET');

-- CreateEnum
CREATE TYPE "FilterConditionOperator" AS ENUM ('IS', 'IS_NOT', 'CONTAINS', 'DOES_NOT_CONTAIN', 'IN', 'NOT_IN');

-- CreateTable
CREATE TABLE "application_mapping" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "applicationId" INTEGER NOT NULL,
    "applicationName" TEXT NOT NULL,
    "assetType" "ApplicationAssetType" NOT NULL,
    "percentValue" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "application_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "application_filter" (
    "id" SERIAL NOT NULL,
    "applicationId" INTEGER NOT NULL,
    "type" "FilterType" NOT NULL,
    "operator" "FilterConditionOperator" NOT NULL,
    "values" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "application_filter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "application_mapping_id_key" ON "application_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "application_mapping_resourceDataId_applicationId_key" ON "application_mapping"("resourceDataId", "applicationId");

-- AddForeignKey
ALTER TABLE "application_mapping" ADD CONSTRAINT "application_mapping_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
