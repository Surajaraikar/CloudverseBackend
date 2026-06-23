-- AddForeignKey
ALTER TABLE "oracle_cost_and_usage" ADD CONSTRAINT "oracle_cost_and_usage_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
