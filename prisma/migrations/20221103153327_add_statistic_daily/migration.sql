-- CreateEnum
CREATE TYPE "StatisticalTypeEnum" AS ENUM ('ACCRUED_COST', 'ASSETS_COUNT', 'POTENTIAL_SAVING', 'RECOMMENDS_COUNT');

-- CreateTable
CREATE TABLE "statistic_daily" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "type" "StatisticalTypeEnum" NOT NULL,
    "provider" "CloudProvider" NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" TEXT,
    "jobInfoId" INTEGER NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "statistic_daily_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "statistic_daily_id_key" ON "statistic_daily"("id");

-- AddForeignKey
ALTER TABLE "statistic_daily" ADD CONSTRAINT "statistic_daily_jobInfoId_fkey" FOREIGN KEY ("jobInfoId") REFERENCES "job_info"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
