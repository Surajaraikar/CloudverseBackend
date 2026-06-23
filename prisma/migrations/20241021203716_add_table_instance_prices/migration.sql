-- CreateTable
CREATE TABLE "export_aws_ec2_prices" (
    "id" TEXT NOT NULL,
    "instanceType" TEXT,
    "partition" TEXT,
    "region" TEXT,
    "tenancy" TEXT,
    "operatingSystem" TEXT,
    "preInstalledSoftware" TEXT,
    "bringYourOwnLicense" BOOLEAN,
    "onDemandHour" DOUBLE PRECISION,
    "reserved" JSONB,
    "savings" JSONB,
    "spotMinPrice" DOUBLE PRECISION,
    "spotMaxPrice" DOUBLE PRECISION,
    "spotAvgPrice" DOUBLE PRECISION,
    "bestOnDemandHourPriceDiff" DOUBLE PRECISION,
    "bestOnDemandHourPrice" DOUBLE PRECISION,
    "bestOnDemandHourPriceRegion" TEXT,
    "bestOnDemandHourPriceRegions" TEXT[],
    "createdDateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "export_aws_ec2_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "export_aws_rds_prices" (
    "id" TEXT NOT NULL,
    "instanceType" TEXT,
    "partition" TEXT,
    "region" TEXT,
    "outpost" BOOLEAN,
    "databaseEngine" TEXT,
    "databaseEdition" TEXT,
    "custom" BOOLEAN,
    "licenseModel" TEXT,
    "deploymentOption" TEXT,
    "auroraIOOptimized" BOOLEAN,
    "engineMediaType" TEXT,
    "reserved" JSONB,
    "onDemandHour" DOUBLE PRECISION,
    "bestOnDemandHourPriceDiff" DOUBLE PRECISION,
    "bestOnDemandHourPrice" DOUBLE PRECISION,
    "bestOnDemandHourPriceRegion" TEXT,
    "bestOnDemandHourPriceRegions" TEXT[],
    "createdDateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "export_aws_rds_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "export_azure_vm_prices" (
    "id" TEXT NOT NULL,
    "vmName" TEXT,
    "regionId" TEXT,
    "regionName" TEXT,
    "tier" TEXT,
    "paymentType" TEXT,
    "linuxPrice" DOUBLE PRECISION,
    "windowsPrice" DOUBLE PRECISION,
    "pricePerMemoryLinux" DOUBLE PRECISION,
    "pricePerMemoryWindows" DOUBLE PRECISION,
    "pricePerCoreLinux" DOUBLE PRECISION,
    "pricePerCoreWindows" DOUBLE PRECISION,
    "bestPriceRegion" TEXT,
    "bestSecondPriceRegion" TEXT,
    "createdDateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "export_azure_vm_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "export_gcp_compute_prices" (
    "id" TEXT NOT NULL,
    "instanceType" TEXT,
    "region" TEXT,
    "operatingSystem" TEXT,
    "priceOnDemand" DOUBLE PRECISION,
    "priceCommit1Yr" DOUBLE PRECISION,
    "priceCommit3Yr" DOUBLE PRECISION,
    "priceSpot" DOUBLE PRECISION,
    "bestOnDemandHourPrice" DOUBLE PRECISION,
    "bestOnDemandHourPriceDiff" DOUBLE PRECISION,
    "bestOnDemandHourPriceRegion" TEXT,
    "bestOnDemandHourPriceRegions" TEXT[],
    "createdDateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "export_gcp_compute_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "export_aws_ec2_prices_id_key" ON "export_aws_ec2_prices"("id");

-- CreateIndex
CREATE INDEX "export_aws_ec2_prices_instanceType_region_tenancy_operating_idx" ON "export_aws_ec2_prices"("instanceType", "region", "tenancy", "operatingSystem");

-- CreateIndex
CREATE UNIQUE INDEX "export_aws_rds_prices_id_key" ON "export_aws_rds_prices"("id");

-- CreateIndex
CREATE INDEX "export_aws_rds_prices_instanceType_region_databaseEngine_li_idx" ON "export_aws_rds_prices"("instanceType", "region", "databaseEngine", "licenseModel");

-- CreateIndex
CREATE UNIQUE INDEX "export_azure_vm_prices_id_key" ON "export_azure_vm_prices"("id");

-- CreateIndex
CREATE INDEX "export_azure_vm_prices_vmName_regionId_tier_paymentType_idx" ON "export_azure_vm_prices"("vmName", "regionId", "tier", "paymentType");

-- CreateIndex
CREATE UNIQUE INDEX "export_gcp_compute_prices_id_key" ON "export_gcp_compute_prices"("id");

-- CreateIndex
CREATE INDEX "export_gcp_compute_prices_instanceType_region_operatingSyst_idx" ON "export_gcp_compute_prices"("instanceType", "region", "operatingSystem");
