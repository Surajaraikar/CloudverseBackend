-- AlterTable
ALTER TABLE
    "report_definition"
ADD
    COLUMN "scheduleJobId" INTEGER,
ALTER COLUMN
    "frequency"
SET
    DEFAULT '{}' :: json;