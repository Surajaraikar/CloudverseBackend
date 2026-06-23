/*
  Warnings:

  - Added the required column `order` to the `application_filter` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `values` on the `application_filter` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "application_filter" ADD COLUMN     "order" INTEGER NOT NULL,
DROP COLUMN "values",
ADD COLUMN     "values" JSONB NOT NULL;
