-- CreateTable
CREATE TABLE "announcement" (
    "id" SERIAL NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "service" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "summary" TEXT,
    "rawId" TEXT NOT NULL,
    "raw" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "announcement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "uq_announcement_provider_service_rawid" ON "announcement"("provider", "service", "rawId");

-- CreateIndex
CREATE INDEX "idx_announcement_provider_service_published" ON "announcement"("provider", "service", "publishedAt");
