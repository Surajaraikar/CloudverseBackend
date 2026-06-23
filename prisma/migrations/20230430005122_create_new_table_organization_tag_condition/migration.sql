-- CreateEnum
CREATE TYPE "Condition" AS ENUM ('EVERY', 'NONE', 'SOME');

-- AlterTable
ALTER TABLE "tag" ADD COLUMN     "organizationTagConditionId" INTEGER;

-- CreateTable
CREATE TABLE "organization_tag_condition" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "condition" "Condition" NOT NULL,

    CONSTRAINT "organization_tag_condition_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "organization_tag_condition_id_key" ON "organization_tag_condition"("id");

-- CreateIndex
CREATE UNIQUE INDEX "organization_tag_condition_orgId_name_key" ON "organization_tag_condition"("orgId", "name");

-- AddForeignKey
ALTER TABLE "tag" ADD CONSTRAINT "tag_organizationTagConditionId_fkey" FOREIGN KEY ("organizationTagConditionId") REFERENCES "organization_tag_condition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
