-- CreateEnum
CREATE TYPE "IntegrationType" AS ENUM ('MASTER', 'MEMBER');

-- AlterTable
ALTER TABLE "integration" ADD COLUMN     "integrationType" "IntegrationType" NOT NULL DEFAULT 'MEMBER';
