-- AlterTable
ALTER TABLE "savings_plan" ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "commitment" DROP NOT NULL,
ALTER COLUMN "upfrontPaymentAmount" DROP NOT NULL,
ALTER COLUMN "recurringPaymentAmount" DROP NOT NULL,
ALTER COLUMN "termDurationInSeconds" DROP NOT NULL,
ALTER COLUMN "paymentOption" DROP NOT NULL;
