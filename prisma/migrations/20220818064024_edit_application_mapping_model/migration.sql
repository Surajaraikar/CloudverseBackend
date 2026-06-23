/*
  Warnings:

  - The values [IN,NOT_IN] on the enum `FilterConditionOperator` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `orgId` to the `application_mapping` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "FilterConditionOperator_new" AS ENUM ('IS', 'IS_NOT', 'CONTAINS', 'DOES_NOT_CONTAIN', 'IS_IN', 'IS_NOT_IN');
ALTER TABLE "application_filter" ALTER COLUMN "operator" TYPE "FilterConditionOperator_new" USING ("operator"::text::"FilterConditionOperator_new");
ALTER TYPE "FilterConditionOperator" RENAME TO "FilterConditionOperator_old";
ALTER TYPE "FilterConditionOperator_new" RENAME TO "FilterConditionOperator";
DROP TYPE "FilterConditionOperator_old";
COMMIT;

-- AlterTable
ALTER TABLE "application_mapping" ADD COLUMN     "orgId" INTEGER NOT NULL;
