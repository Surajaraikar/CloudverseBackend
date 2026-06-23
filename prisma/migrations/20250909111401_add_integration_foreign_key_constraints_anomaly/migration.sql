-- AddForeignKey
ALTER TABLE "cost_daily_by_service" ADD CONSTRAINT "cost_daily_by_service_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cost_service_status_history" ADD CONSTRAINT "cost_service_status_history_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
