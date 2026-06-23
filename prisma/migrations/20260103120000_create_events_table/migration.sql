-- CreateTable
CREATE TABLE IF NOT EXISTS "cloud_provider_driver"."events" (
    "id" SERIAL NOT NULL,
    "orgId" INTEGER NOT NULL,
    "eventId" BIGINT,
    "eventName" VARCHAR(255) NOT NULL,
    "serviceName" VARCHAR(255) NOT NULL,
    "type" VARCHAR(100),
    "provider" VARCHAR(100),
    "scope" TEXT[],
    "startDate" TIMESTAMP(3) WITHOUT TIME ZONE,
    "endDate" TIMESTAMP(3) WITHOUT TIME ZONE,
    "expectedDirection" VARCHAR(10),
    "expectedCost" BIGINT,
    "expectedServices" TEXT,
    "criticality" VARCHAR(50),
    "eventImpact" DOUBLE PRECISION,
    "confidence" DOUBLE PRECISION,
    "owner" VARCHAR(255),
    "comments" TEXT,
    "linkedPredictiveAnomaly" BIGINT[] NOT NULL DEFAULT ARRAY[]::BIGINT[],
    "marked" BOOLEAN,
    "createdAt" TIMESTAMP(3) WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) WITHOUT TIME ZONE NOT NULL,

    CONSTRAINT "events_pkey" PRIMARY KEY ("id")
);
