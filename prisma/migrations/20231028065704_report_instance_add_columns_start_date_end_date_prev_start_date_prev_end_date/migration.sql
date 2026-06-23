-- AlterTable
ALTER TABLE "report_instance" ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "prevEndDate" TIMESTAMP(3),
ADD COLUMN     "prevStartDate" TIMESTAMP(3),
ADD COLUMN     "startDate" TIMESTAMP(3);
