/*
  Warnings:

  - A unique constraint covering the columns `[project]` on the table `drl_master_tag_mapping` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "drl_master_tag_mapping_project_key" ON "drl_master_tag_mapping"("project");
