-- CreateEnum
CREATE TYPE "CloudProvider" AS ENUM ('AWS', 'GCP', 'DO', 'AZURE', 'ALC', 'TCC');

-- CreateEnum
CREATE TYPE "IntegrationStatus" AS ENUM ('READY', 'ERROR');

-- CreateEnum
CREATE TYPE "InstanceStatus" AS ENUM ('READY', 'ERROR');

-- CreateEnum
CREATE TYPE "InstanceState" AS ENUM ('PENDING', 'INITIALIZING', 'RUNNING', 'STARTING', 'TERMINATING', 'TERMINATED', 'UPDATING', 'STOPPING', 'STOPPED', 'SHUTTING_DOWN', 'PROVISIONING', 'STAGING', 'REPAIRING', 'SUSPENDING', 'SUSPENDED', 'NEW', 'ACTIVE', 'OFF', 'ARCHIVE');

-- CreateEnum
CREATE TYPE "IntegrationMethod" AS ENUM ('USER_IDENTITY', 'ADMIN_IDENTITY');

-- CreateEnum
CREATE TYPE "JobStatus" AS ENUM ('IN_PROGRESS', 'SUCCESS', 'ERROR', 'UNFINISHED', 'NOT_AVAILABLE');

-- CreateEnum
CREATE TYPE "CurrencyUnit" AS ENUM ('EUR', 'USD', 'SGD', 'VND');

-- CreateEnum
CREATE TYPE "TagType" AS ENUM ('AUTO_DISCOVERY', 'SERVICE_CATEGORY', 'USER_DEFINE');

-- CreateEnum
CREATE TYPE "ResourceDataState" AS ENUM ('OUT_OF_SYNC', 'PENDING', 'RUNNING', 'STOPPING', 'STOPPED', 'PROCESSING', 'DELETED', 'SUSPENDING', 'SUSPENDED', 'UNKNOWN');

-- CreateTable
CREATE TABLE "integration" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "status" "IntegrationStatus" NOT NULL DEFAULT E'READY',
    "cloudIdentity" TEXT,
    "variant" JSONB,
    "credentials" JSONB,
    "isConnected" BOOLEAN NOT NULL DEFAULT false,
    "message" TEXT,
    "lastSyncedTime" TIMESTAMPTZ(3),
    "integrationMethod" "IntegrationMethod" NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "integration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "resource_category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_type" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "resource_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_info" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "resourceTypeId" INTEGER NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "status" "JobStatus" NOT NULL DEFAULT E'UNFINISHED',
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_data" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "resourceState" "ResourceDataState" NOT NULL DEFAULT E'UNKNOWN',
    "resourceCreatedTime" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "resource_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_weekly" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "weekOfYear" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_weekly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_quarterly" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "quarterOfYear" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_quarterly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cost_monthly" (
    "id" SERIAL NOT NULL,
    "cloudId" TEXT NOT NULL,
    "jobInfoId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" "CurrencyUnit",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_monthly_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ip_country_cache" (
    "id" SERIAL NOT NULL,
    "ip" TEXT NOT NULL,
    "countryName" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "variant" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "ip_country_cache_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "region_mapping" (
    "id" SERIAL NOT NULL,
    "region" TEXT NOT NULL,
    "regionId" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "variant" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "region_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tag" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "type" "TagType" NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "tag_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "integration_id_key" ON "integration"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_category_id_key" ON "resource_category"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_type_id_key" ON "resource_type"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_type_name_key" ON "resource_type"("name");

-- CreateIndex
CREATE UNIQUE INDEX "job_info_id_key" ON "job_info"("id");

-- CreateIndex
CREATE UNIQUE INDEX "job_info_integrationId_resourceTypeId_key" ON "job_info"("integrationId", "resourceTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "resource_data_id_key" ON "resource_data"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_id_key" ON "cost"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_weekly_id_key" ON "cost_weekly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_quarterly_id_key" ON "cost_quarterly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "cost_monthly_id_key" ON "cost_monthly"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ip_country_cache_id_key" ON "ip_country_cache"("id");

-- CreateIndex
CREATE UNIQUE INDEX "ip_country_cache_ip_key" ON "ip_country_cache"("ip");

-- CreateIndex
CREATE UNIQUE INDEX "region_mapping_id_key" ON "region_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "region_mapping_regionId_key" ON "region_mapping"("regionId");

-- CreateIndex
CREATE UNIQUE INDEX "tag_id_key" ON "tag"("id");

-- CreateIndex
CREATE UNIQUE INDEX "tag_orgId_type_key_value_key" ON "tag"("orgId", "type", "key", "value");

-- AddForeignKey
ALTER TABLE "resource_type" ADD CONSTRAINT "resource_type_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "resource_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_info" ADD CONSTRAINT "job_info_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_info" ADD CONSTRAINT "job_info_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_data" ADD CONSTRAINT "resource_data_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost" ADD CONSTRAINT "cost_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_weekly" ADD CONSTRAINT "cost_weekly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_quarterly" ADD CONSTRAINT "cost_quarterly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_monthly" ADD CONSTRAINT "cost_monthly_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
