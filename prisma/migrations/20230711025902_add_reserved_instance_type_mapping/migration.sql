-- CreateTable
CREATE TABLE "reserved_instance_type_mapping" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "regionId" TEXT NOT NULL,
    "year" INTEGER,
    "type" TEXT,
    "hourlyCost" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,

    CONSTRAINT "reserved_instance_type_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "reserved_instance_type_mapping_id_key" ON "reserved_instance_type_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "reserved_instance_type_mapping_name_year_provider_regionId_key" ON "reserved_instance_type_mapping"("name", "year", "provider", "regionId");
