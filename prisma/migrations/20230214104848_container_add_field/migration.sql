-- AlterTable
ALTER TABLE "container" ADD COLUMN     "autoScaling" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "autopilot" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "clusterIpv4Cidr" TEXT,
ADD COLUMN     "version" TEXT;
