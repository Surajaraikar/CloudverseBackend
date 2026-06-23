-- AlterTable
ALTER TABLE "drl_master_tag_mapping" ALTER COLUMN "master_tag" DROP NOT NULL,
ALTER COLUMN "unit_head" DROP NOT NULL,
ALTER COLUMN "unit" DROP NOT NULL;
