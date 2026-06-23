/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `aws_cost_and_usage` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[identity_line_item_id,line_item_usage_start_date]` on the table `aws_cost_and_usage` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
ALTER TYPE "RecommendationType" ADD VALUE 'LICENSING';
