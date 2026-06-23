-- AlterTable
ALTER TABLE "tag" ADD COLUMN     "snapshotOrganizationTagConditionId" INTEGER;

-- CreateTable
CREATE TABLE "snapshot_organization_tag_condition" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "condition" "Condition" NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT DATE_TRUNC('milliseconds', current_date::timestamp + INTERVAL '1 day') - INTERVAL '1 millisecond',

    CONSTRAINT "snapshot_organization_tag_condition_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_organization_tag_condition_id_key" ON "snapshot_organization_tag_condition"("id");

-- CreateIndex
CREATE UNIQUE INDEX "snapshot_organization_tag_condition_orgId_name_date_key" ON "snapshot_organization_tag_condition"("orgId", "name", "date");

-- AddForeignKey
ALTER TABLE "tag" ADD CONSTRAINT "tag_snapshotOrganizationTagConditionId_fkey" FOREIGN KEY ("snapshotOrganizationTagConditionId") REFERENCES "snapshot_organization_tag_condition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
