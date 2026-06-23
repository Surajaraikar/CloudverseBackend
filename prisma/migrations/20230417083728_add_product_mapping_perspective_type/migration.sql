-- CreateEnum
CREATE TYPE "PerspectiveType" AS ENUM ('PRODUCT', 'CUSTOMER', 'PROJECT', 'ENVIRONMENT');

-- AlterTable
ALTER TABLE "product_mapping" ADD COLUMN     "perspectiveType" "PerspectiveType" DEFAULT 'PRODUCT';
