/*
  Warnings:

  - Added the required column `amountInUsd` to the `perspective_to_common_cost_allocation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `perspective_to_common_cost_allocation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "perspective_to_common_cost_allocation" ADD COLUMN     "amountInUsd" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;
