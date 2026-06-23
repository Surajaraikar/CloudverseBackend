-- CreateTable
CREATE TABLE "cloud_provider_driver"."export_azure_sql_prices" (
    "id" TEXT NOT NULL,
    "sql_instance_type" TEXT,
    "region_id" TEXT,
    "region_name" TEXT,
    "database_engine" TEXT,
    "database_edition" TEXT,
    "deployment_option" TEXT,
    "license_model" TEXT,
    "tier" TEXT,
    "v_core_count" INTEGER,
    "hourly_cost" DECIMAL(10,6),
    "monthly_cost" DECIMAL(10,6),
    "storage_cost_per_gb" DECIMAL(10,6),
    "backup_cost_per_gb" DECIMAL(10,6),
    "created_date_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "export_azure_sql_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "export_azure_sql_prices_sql_instance_type_region_id_database_engine_database_edition_idx" ON "cloud_provider_driver"."export_azure_sql_prices"("sql_instance_type", "region_id", "database_engine", "database_edition"); 