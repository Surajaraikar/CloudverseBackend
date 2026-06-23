-- CreateTable
CREATE TABLE "chargeback_rule" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "orgId" INTEGER NOT NULL,
    "name" VARCHAR(128) NOT NULL,
    "sourcePoolId" UUID NOT NULL,
    "conditionsJson" JSONB NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 100,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" INTEGER,
    "updatedBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chargeback_rule_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "chargeback_rule_orgId_isDeleted_idx" ON "chargeback_rule"("orgId", "isDeleted");

-- CreateIndex
CREATE INDEX "chargeback_rule_sourcePoolId_idx" ON "chargeback_rule"("sourcePoolId");

-- CreateIndex
CREATE INDEX "chargeback_rule_isActive_idx" ON "chargeback_rule"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "chargeback_rule_orgId_name_active_uq"
ON "chargeback_rule"("orgId", lower("name"))
WHERE "isDeleted" = false;

-- AddForeignKey
ALTER TABLE "chargeback_rule"
ADD CONSTRAINT "chargeback_rule_sourcePoolId_fkey"
FOREIGN KEY ("sourcePoolId") REFERENCES "chargeback_pool"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
