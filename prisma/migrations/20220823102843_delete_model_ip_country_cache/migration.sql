/*
  Warnings:

  - You are about to drop the `application_filter` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ip_country_cache` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "application_filter";

-- DropTable
DROP TABLE "ip_country_cache";

-- DropEnum
DROP TYPE "FilterConditionOperator";

-- DropEnum
DROP TYPE "FilterType";
