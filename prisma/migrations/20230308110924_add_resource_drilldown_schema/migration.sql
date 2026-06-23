-- CreateTable
CREATE TABLE "resource_drilldown" (
    "id" SERIAL NOT NULL,
    "parentId" INTEGER DEFAULT 0,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "resource_drilldown_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resource_drilldown_mapping" (
    "id" SERIAL NOT NULL,
    "resourceDrilldownId" INTEGER NOT NULL,
    "resourceTypeId" INTEGER NOT NULL,

    CONSTRAINT "resource_drilldown_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "resource_drilldown_id_key" ON "resource_drilldown"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_drilldown_type_key" ON "resource_drilldown"("type");

-- CreateIndex
CREATE UNIQUE INDEX "resource_drilldown_mapping_id_key" ON "resource_drilldown_mapping"("id");

-- CreateIndex
CREATE UNIQUE INDEX "resource_drilldown_mapping_resourceDrilldownId_resourceType_key" ON "resource_drilldown_mapping"("resourceDrilldownId", "resourceTypeId");

-- AddForeignKey
ALTER TABLE "resource_drilldown_mapping" ADD CONSTRAINT "resource_drilldown_mapping_resourceDrilldownId_fkey" FOREIGN KEY ("resourceDrilldownId") REFERENCES "resource_drilldown"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource_drilldown_mapping" ADD CONSTRAINT "resource_drilldown_mapping_resourceTypeId_fkey" FOREIGN KEY ("resourceTypeId") REFERENCES "resource_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
