-- CreateTable
CREATE TABLE "instance_type_mapping" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "regionId" TEXT NOT NULL,
    "cpu" DOUBLE PRECISION NOT NULL,
    "memory" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "variant" JSONB,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "instance_type_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "instance_type_mapping_id_key" ON "instance_type_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "instance_type_mapping_name_provider_regionId_key" ON "instance_type_mapping"("name", "provider", "regionId");
