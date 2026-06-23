/*
  Warnings:

  - The values [READY] on the enum `IntegrationStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "IntegrationStatus_new" AS ENUM ('ACTIVE', 'INACTIVE', 'ERROR', 'INITIALIZING');
ALTER TABLE "integration" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "integration" ALTER COLUMN "status" TYPE "IntegrationStatus_new" USING ("status"::text::"IntegrationStatus_new");
ALTER TYPE "IntegrationStatus" RENAME TO "IntegrationStatus_old";
ALTER TYPE "IntegrationStatus_new" RENAME TO "IntegrationStatus";
DROP TYPE "IntegrationStatus_old";
ALTER TABLE "integration" ALTER COLUMN "status" SET DEFAULT 'INITIALIZING';
COMMIT;

-- AlterTable
ALTER TABLE "integration" ALTER COLUMN "status" SET DEFAULT E'INITIALIZING';
