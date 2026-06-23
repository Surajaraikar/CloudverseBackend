-- CreateEnum
CREATE TYPE "ChargebackPoolType" AS ENUM ('COST', 'CREDIT');

-- CreateEnum
CREATE TYPE "ChargebackPoolCategory" AS ENUM ('DIRECT', 'SHARED', 'SYSTEM');

-- CreateTable
CREATE TABLE "chargeback_pool" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "orgId" INTEGER NOT NULL,
    "name" VARCHAR(128) NOT NULL,
    "type" "ChargebackPoolType" NOT NULL,
    "category" "ChargebackPoolCategory" NOT NULL,
    "conditionsJson" JSONB NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chargeback_pool_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "chargeback_pool_orgId_idx" ON "chargeback_pool"("orgId");

-- CreateIndex
CREATE INDEX "chargeback_pool_orgId_isDeleted_idx" ON "chargeback_pool"("orgId", "isDeleted");

-- CreateIndex
CREATE INDEX "chargeback_pool_updatedAt_idx" ON "chargeback_pool"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "chargeback_pool_orgId_name_active_uq"
ON "chargeback_pool"("orgId", lower("name"))
WHERE "isDeleted" = false;
