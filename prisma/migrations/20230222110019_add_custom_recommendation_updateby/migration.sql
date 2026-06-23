/*
  Warnings:

  - You are about to drop the `ResourceStateObservation` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[thresholdResourceId,resourceDataId,datetime]` on the table `threshold_observation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `resourceDataId` to the `threshold_observation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey 
ALTER TABLE "ResourceStateObservation" DROP CONSTRAINT "ResourceStateObservation_resourceDataId_fkey";

-- AlterTable
ALTER TABLE "threshold_setting_tenant" ADD COLUMN     "updatedBy" INTEGER;

-- DropTable
DROP TABLE "ResourceStateObservation";

-- CreateTable
CREATE TABLE "resource_state_observation" (
    "id" SERIAL NOT NULL,
    "resourceDataId" INTEGER NOT NULL,
    "datetime" TIMESTAMP(3) NOT NULL,
    "fromState" TEXT NOT NULL,
    "toState" TEXT NOT NULL,

    CONSTRAINT "resource_state_observation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "resource_state_observation_id_key" ON "resource_state_observation"("id");

-- AddForeignKey
ALTER TABLE "resource_state_observation" ADD CONSTRAINT "resource_state_observation_resourceDataId_fkey" FOREIGN KEY ("resourceDataId") REFERENCES "resource_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
