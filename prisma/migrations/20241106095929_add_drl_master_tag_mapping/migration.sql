-- CreateTable
CREATE TABLE "drl_master_tag_mapping" (
    "id" SERIAL NOT NULL,
    "project" TEXT NOT NULL,
    "master_tag" TEXT NOT NULL,
    "unit_head" TEXT NOT NULL,
    "unit" TEXT NOT NULL,

    CONSTRAINT "drl_master_tag_mapping_pkey" PRIMARY KEY ("id")
);
