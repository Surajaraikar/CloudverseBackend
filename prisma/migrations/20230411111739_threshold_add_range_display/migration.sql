-- AlterTable
ALTER TABLE "threshold_setting_tenant" ADD COLUMN     "display" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "rangeMax" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN     "rangeMin" DOUBLE PRECISION DEFAULT 0;
