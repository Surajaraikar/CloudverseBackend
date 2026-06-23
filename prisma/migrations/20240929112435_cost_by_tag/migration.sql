-- CreateTable
CREATE TABLE "cost_tag" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "tags" JSONB,
    "amount" DOUBLE PRECISION,
    "amountInUsd" DOUBLE PRECISION,
    "currencyUnit" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cost_tag_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cost_tag_id_key" ON "cost_tag"("id");

-- CreateIndex
CREATE INDEX "cost_tag_integrationId_date_index" ON "cost_tag"("integrationId", "date");

-- AddForeignKey
ALTER TABLE "cost_tag" ADD CONSTRAINT "cost_tag_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
