-- AlterTable
ALTER TABLE "integration" ADD COLUMN     "lastConnectionTriggeredAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;
