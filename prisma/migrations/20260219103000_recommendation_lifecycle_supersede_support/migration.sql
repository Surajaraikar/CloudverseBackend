-- ============================================================
-- Migration: Recommendation lifecycle + supersede support
-- Schema: cloud_provider_driver
-- ============================================================

-- ------------------------------------------------------------
-- 1) Add new enum values (idempotent)
-- ------------------------------------------------------------
ALTER TYPE cloud_provider_driver."RecommendationState"
  ADD VALUE IF NOT EXISTS 'CLOSED';

ALTER TYPE cloud_provider_driver."RecommendationState"
  ADD VALUE IF NOT EXISTS 'SUPERSEDED';


-- ------------------------------------------------------------
-- 2) Add new columns (idempotent)
-- ------------------------------------------------------------
ALTER TABLE cloud_provider_driver.recommendation
  ADD COLUMN IF NOT EXISTS "identityKey" text,
  ADD COLUMN IF NOT EXISTS "contextHash" text,
  ADD COLUMN IF NOT EXISTS "engineSource" text,
  ADD COLUMN IF NOT EXISTS "scopeKey" text,
  ADD COLUMN IF NOT EXISTS "supersededById" integer,
  ADD COLUMN IF NOT EXISTS "lastSeenAt" timestamp(3),
  ADD COLUMN IF NOT EXISTS "lastSeenRunId" text,
  ADD COLUMN IF NOT EXISTS "closedAt" timestamp(3),
  ADD COLUMN IF NOT EXISTS "statusReason" text;


-- ------------------------------------------------------------
-- 3) Normalize accidental lowercase columns (if any)
-- ------------------------------------------------------------
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema='cloud_provider_driver'
      AND table_name='recommendation'
      AND column_name='identitykey'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema='cloud_provider_driver'
      AND table_name='recommendation'
      AND column_name='identityKey'
  ) THEN
    ALTER TABLE cloud_provider_driver.recommendation
      RENAME COLUMN identitykey TO "identityKey";
  END IF;
END $$;


-- ------------------------------------------------------------
-- 4) Self-referencing FK for supersede chain (idempotent)
-- ------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'recommendation_supersededById_fkey'
      AND conrelid = 'cloud_provider_driver.recommendation'::regclass
  ) THEN
    ALTER TABLE cloud_provider_driver.recommendation
      ADD CONSTRAINT "recommendation_supersededById_fkey"
      FOREIGN KEY ("supersededById")
      REFERENCES cloud_provider_driver.recommendation(id)
      ON DELETE SET NULL
      ON UPDATE CASCADE;
  END IF;
END $$;


-- ------------------------------------------------------------
-- 5) Indexes (idempotent)
-- ------------------------------------------------------------
CREATE INDEX IF NOT EXISTS "recommendation_identityKey_idx"
  ON cloud_provider_driver.recommendation ("identityKey");

CREATE INDEX IF NOT EXISTS "recommendation_state_isDeleted_idx"
  ON cloud_provider_driver.recommendation (state, "isDeleted");


-- ============================================================
-- End of migration
-- ============================================================
