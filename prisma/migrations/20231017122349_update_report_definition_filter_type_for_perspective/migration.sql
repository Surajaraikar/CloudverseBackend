/*
  Warnings:

  - The values [PRODUCT_PERSPECTIVE,CUSTOMER_PERSPECTIVE] on the enum `ReportDefinitionFilterType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ReportDefinitionFilterType_new" AS ENUM ('PROVIDER', 'ACCOUNT', 'REGION', 'AZ', 'CATEGORY', 'PRODUCT', 'CUSTOMER');
ALTER TABLE "report_definition_scope_filter" ALTER COLUMN "type" TYPE "ReportDefinitionFilterType_new" USING ("type"::text::"ReportDefinitionFilterType_new");
ALTER TYPE "ReportDefinitionFilterType" RENAME TO "ReportDefinitionFilterType_old";
ALTER TYPE "ReportDefinitionFilterType_new" RENAME TO "ReportDefinitionFilterType";
DROP TYPE "ReportDefinitionFilterType_old";
COMMIT;

-- AlterTable
ALTER TABLE "report_definition" ALTER COLUMN "frequency" SET DEFAULT '{}'::json;
