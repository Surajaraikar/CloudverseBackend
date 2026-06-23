-- CreateEnum
CREATE TYPE "ContainerType" AS ENUM ('EKS');

-- AlterTable
ALTER TABLE "container" ADD COLUMN     "type" "ContainerType";
