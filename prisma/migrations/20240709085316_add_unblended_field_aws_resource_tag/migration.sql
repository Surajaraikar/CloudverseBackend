-- AlterTable
ALTER TABLE "aws_cost_by_services" ADD COLUMN     "unblendedCost" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "aws_resource_tag" ADD COLUMN     "unblendedCost" DOUBLE PRECISION;
