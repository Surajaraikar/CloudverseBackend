-- CreateTable
CREATE TABLE "threshold_setting_tenant_tag" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "type" "ThresholdType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "threshold_setting_tenant_tag_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "threshold_setting_tenant_tag_id_key" ON "threshold_setting_tenant_tag"("id");

-- CreateIndex
CREATE UNIQUE INDEX "threshold_setting_tenant_tag_orgId_type_value_key" ON "threshold_setting_tenant_tag"("orgId", "type", "value");
