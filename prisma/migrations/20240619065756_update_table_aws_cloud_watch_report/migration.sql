/*
  Warnings:

  - You are about to drop the column `logGroup` on the `aws_cloud_watch_report` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `aws_cloud_watch_report` table. All the data in the column will be lost.
  - You are about to drop the column `project` on the `aws_cloud_watch_report` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[date,integrationId,logGroupArn,tagId]` on the table `aws_cloud_watch_report` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `date` to the `aws_cloud_watch_report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `logGroupArn` to the `aws_cloud_watch_report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `logName` to the `aws_cloud_watch_report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tagId` to the `aws_cloud_watch_report` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "aws_cloud_watch_report" DROP COLUMN "logGroup",
DROP COLUMN "name",
DROP COLUMN "project",
ADD COLUMN     "date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "logGroupArn" TEXT NOT NULL,
ADD COLUMN     "logName" TEXT NOT NULL,
ADD COLUMN     "tagId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "aws_cloud_watch_report_date_integrationId_logGroupArn_tagId_key" ON "aws_cloud_watch_report"("date", "integrationId", "logGroupArn", "tagId");

-- AddForeignKey
ALTER TABLE "aws_cloud_watch_report" ADD CONSTRAINT "aws_cloud_watch_report_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
