/*
  Warnings:

  - The `currencyUnit` column on the `cost_billing` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_average` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_department` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_product` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_region` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_resource_type` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_tenant` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_daily_by_zone` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly_by_department` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly_by_integration` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly_by_region` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly_by_resource_type` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_monthly_by_zone` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_quarterly` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_weekly` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_weekly_by_department` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_weekly_by_region` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_weekly_by_resource_type` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `cost_weekly_by_zone` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `currencyUnit` column on the `recommendation` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `costUnit` on the `snapshot_resource` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "cost_billing" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_average" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_department" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_product" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_region" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_resource_type" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_tenant" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_daily_by_zone" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly_by_department" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly_by_integration" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly_by_region" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly_by_resource_type" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_monthly_by_zone" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_quarterly" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_weekly" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_weekly_by_department" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_weekly_by_region" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_weekly_by_resource_type" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "cost_weekly_by_zone" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT;

-- AlterTable
ALTER TABLE "recommendation" DROP COLUMN "currencyUnit",
ADD COLUMN     "currencyUnit" TEXT DEFAULT 'USD';

-- AlterTable
ALTER TABLE "snapshot_resource" DROP COLUMN "costUnit",
ADD COLUMN     "costUnit" TEXT NOT NULL DEFAULT 'USD';
