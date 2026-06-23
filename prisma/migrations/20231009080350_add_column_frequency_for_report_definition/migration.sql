-- AlterTable
ALTER TABLE "report_definition" ADD COLUMN     "frequency" JSONB NOT NULL DEFAULT '{}'::json;
