-- CreateTable
CREATE TABLE "aws_billing_report" (
    "id" SERIAL NOT NULL,
    "integrationId" INTEGER NOT NULL,
    "orgId" INTEGER NOT NULL,
    "lineItemName" TEXT NOT NULL,
    "amortizedCost" DOUBLE PRECISION,
    "blendedCost" DOUBLE PRECISION,
    "netAmortizedCost" DOUBLE PRECISION,
    "netUnblendedCost" DOUBLE PRECISION,
    "unblendedCost" DOUBLE PRECISION,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "aws_billing_report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "aws_billing_report_id_key" ON "aws_billing_report"("id");

-- CreateIndex
CREATE UNIQUE INDEX "aws_billing_report_integrationId_orgId_lineItemName_date_key" ON "aws_billing_report"("integrationId", "orgId", "lineItemName", "date");

-- AddForeignKey
ALTER TABLE "aws_billing_report" ADD CONSTRAINT "aws_billing_report_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
