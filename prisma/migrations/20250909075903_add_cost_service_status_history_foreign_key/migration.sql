-- AddForeignKey
ALTER TABLE "cost_service_status_history" ADD CONSTRAINT "cost_service_status_history_costDailyByServiceId_fkey" FOREIGN KEY ("costDailyByServiceId") REFERENCES "cost_daily_by_service"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
