-- CreateTable
CREATE TABLE "credit_discount_by_integration" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "orgId" INTEGER NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'CREDIT',
    "amountInUsd" DOUBLE PRECISION,
    "amount" DOUBLE PRECISION,
    "currencyUnit" TEXT DEFAULT 'USD',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "credit_discount_by_integration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "credit_discount" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "orgId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'CREDIT',
    "amountInUsd" DOUBLE PRECISION,

    CONSTRAINT "credit_discount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "credit_discount_config" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "orgId" INTEGER NOT NULL,
    "perspectiveId" INTEGER NOT NULL,
    "amountInUsd" DOUBLE PRECISION,
    "unit" TEXT,
    "creditDiscountId" INTEGER NOT NULL,

    CONSTRAINT "credit_discount_config_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_by_integration_id_key" ON "credit_discount_by_integration"("id");

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_by_integration_date_integrationId_provider__key" ON "credit_discount_by_integration"("date", "integrationId", "provider", "type");

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_id_key" ON "credit_discount"("id");

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_date_orgId_name_provider_type_key" ON "credit_discount"("date", "orgId", "name", "provider", "type");

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_config_id_key" ON "credit_discount_config"("id");

-- CreateIndex
CREATE UNIQUE INDEX "credit_discount_config_date_orgId_perspectiveId_key" ON "credit_discount_config"("date", "orgId", "perspectiveId");

-- AddForeignKey
ALTER TABLE "credit_discount_by_integration" ADD CONSTRAINT "credit_discount_by_integration_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "credit_discount_config" ADD CONSTRAINT "credit_discount_config_creditDiscountId_fkey" FOREIGN KEY ("creditDiscountId") REFERENCES "credit_discount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
