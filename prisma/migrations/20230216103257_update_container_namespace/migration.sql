/*
  Warnings:

  - The `variant` column on the `container_namespace` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "container_namespace" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false,
DROP COLUMN "variant",
ADD COLUMN     "variant" JSONB;
