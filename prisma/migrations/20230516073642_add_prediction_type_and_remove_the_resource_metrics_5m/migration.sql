/*
  Warnings:

  - You are about to drop the `resource_metrics_5m` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "PredictionType" AS ENUM ('MOVING_AVERAGE', 'ARIMA', 'UNKNOWN');

-- DropForeignKey
ALTER TABLE "resource_metrics_5m" DROP CONSTRAINT "resource_metrics_5m_jobInfoId_fkey";

-- DropForeignKey
ALTER TABLE "resource_metrics_5m" DROP CONSTRAINT "resource_metrics_5m_regionId_fkey";

-- AlterTable
ALTER TABLE "cost_prediction_daily" ADD COLUMN     "type" "PredictionType" NOT NULL DEFAULT 'UNKNOWN';

-- DropTable
DROP TABLE "resource_metrics_5m";
