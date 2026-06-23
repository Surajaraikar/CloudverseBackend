/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `aws_cost_and_usage` will be added. If there are existing duplicate values, this will fail.
  - The required column `id` was added to the `aws_cost_and_usage` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
DROP TABLE IF EXISTS "aws_cost_and_usage" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m01" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m02" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m03" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m04" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m05" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m06" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m07" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m08" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m09" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m10" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m11" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2022m12" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m01" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m02" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m03" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m04" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m05" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m06" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m07" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m08" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m09" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m10" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m11" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2023m12" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m01" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m03" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m04" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m05" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m06" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m07" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m08" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m09" CASCADE;
DROP TABLE IF EXISTS "aws_cost_and_usage_y2024m10" CASCADE;


-- CreateTable
CREATE TABLE "aws_cost_and_usage" (
    "id" TEXT NOT NULL,
    "orgId" INTEGER NOT NULL,
    "pullFromIntegrationId" INTEGER NOT NULL,
    "integrationId" INTEGER,
    "provider" TEXT NOT NULL,
    "identity_line_item_id" TEXT NOT NULL,
    "line_item_usage_start_date" TIMESTAMP(3) NOT NULL,
    "resource_tags" JSONB,
    "identity_time_interval" TEXT,
    "bill_invoice_id" TEXT,
    "bill_invoicing_entity" TEXT,
    "bill_billing_entity" TEXT,
    "bill_bill_type" TEXT,
    "bill_payer_account_id" TEXT,
    "bill_billing_period_start_date" TIMESTAMP(3),
    "bill_billing_period_end_date" TIMESTAMP(3),
    "line_item_usage_account_id" TEXT,
    "line_item_line_item_type" TEXT,
    "line_item_usage_end_date" TIMESTAMP(3),
    "line_item_product_code" TEXT,
    "line_item_usage_type" TEXT,
    "line_item_operation" TEXT,
    "line_item_availability_zone" TEXT,
    "line_item_resource_id" TEXT,
    "line_item_usage_amount" DOUBLE PRECISION,
    "line_item_normalization_factor" DOUBLE PRECISION,
    "line_item_normalized_usage_amount" DOUBLE PRECISION,
    "line_item_currency_code" TEXT,
    "line_item_unblended_rate" TEXT,
    "line_item_unblended_cost" DOUBLE PRECISION,
    "line_item_blended_rate" TEXT,
    "line_item_blended_cost" DOUBLE PRECISION,
    "line_item_line_item_description" TEXT,
    "line_item_tax_type" TEXT,
    "line_item_net_unblended_rate" TEXT,
    "line_item_net_unblended_cost" DOUBLE PRECISION,
    "line_item_legal_entity" TEXT,
    "product_product_name" TEXT,
    "product_purchase_option" TEXT,
    "product_size_flex" TEXT,
    "product_account_assistance" TEXT,
    "product_alarm_type" TEXT,
    "product_alpha3countrycode" TEXT,
    "product_api_calls" TEXT,
    "product_architectural_review" TEXT,
    "product_architecture" TEXT,
    "product_architecture_support" TEXT,
    "product_attachment_type" TEXT,
    "product_availability" TEXT,
    "product_availability_zone" TEXT,
    "product_backupservice" TEXT,
    "product_best_practices" TEXT,
    "product_bundle" TEXT,
    "product_bundle_description" TEXT,
    "product_bundle_group" TEXT,
    "product_cache_engine" TEXT,
    "product_cache_type" TEXT,
    "product_capacity" TEXT,
    "product_capacitystatus" TEXT,
    "product_case_severityresponse_times" TEXT,
    "product_category" TEXT,
    "product_ci_type" TEXT,
    "product_classicnetworkingsupport" TEXT,
    "product_clock_speed" TEXT,
    "product_cloud_search_version" TEXT,
    "product_compute_family" TEXT,
    "product_compute_type" TEXT,
    "product_connection_type" TEXT,
    "product_content_type" TEXT,
    "product_continent" TEXT,
    "product_country" TEXT,
    "product_counts_against_quota" TEXT,
    "product_cputype" TEXT,
    "product_current_generation" TEXT,
    "product_customer_service_and_communities" TEXT,
    "product_data_transfer_quota" TEXT,
    "product_database_edition" TEXT,
    "product_database_engine" TEXT,
    "product_datatransferout" TEXT,
    "product_dedicated_ebs_throughput" TEXT,
    "product_deployment_option" TEXT,
    "product_describes" TEXT,
    "product_description" TEXT,
    "product_destination_country_iso_code" TEXT,
    "product_direct_connect_location" TEXT,
    "product_durability" TEXT,
    "product_ecu" TEXT,
    "product_edition" TEXT,
    "product_endpoint_type" TEXT,
    "product_engine_code" TEXT,
    "product_engine_major_version" TEXT,
    "product_enhanced_networking_supported" TEXT,
    "product_equivalentondemandsku" TEXT,
    "product_event_type" TEXT,
    "product_extended_support_pricing_year" TEXT,
    "product_fee_code" TEXT,
    "product_fee_description" TEXT,
    "product_file_system_type" TEXT,
    "product_finding_group" TEXT,
    "product_finding_source" TEXT,
    "product_finding_storage" TEXT,
    "product_free_overage" TEXT,
    "product_free_trial" TEXT,
    "product_free_usage_included" TEXT,
    "product_from_location" TEXT,
    "product_from_location_type" TEXT,
    "product_from_region_code" TEXT,
    "product_georegioncode" TEXT,
    "product_gets" TEXT,
    "product_gpu_memory" TEXT,
    "product_group" TEXT,
    "product_group_description" TEXT,
    "product_included_services" TEXT,
    "product_instance" TEXT,
    "product_instance_family" TEXT,
    "product_instance_type" TEXT,
    "product_instance_type_family" TEXT,
    "product_instances" TEXT,
    "product_instancesku" TEXT,
    "product_intel_avx2_available" TEXT,
    "product_intel_avx_available" TEXT,
    "product_intel_turbo_available" TEXT,
    "product_invocation" TEXT,
    "product_launch_support" TEXT,
    "product_license" TEXT,
    "product_license_model" TEXT,
    "product_location" TEXT,
    "product_location_type" TEXT,
    "product_logs_destination" TEXT,
    "product_marketoption" TEXT,
    "product_max_iops_burst_performance" TEXT,
    "product_max_iopsvolume" TEXT,
    "product_max_throughputvolume" TEXT,
    "product_max_volume_size" TEXT,
    "product_maximum_storage_volume" TEXT,
    "product_memory" TEXT,
    "product_memory_gib" TEXT,
    "product_memorytype" TEXT,
    "product_message_countfee" TEXT,
    "product_message_delivery_frequency" TEXT,
    "product_message_delivery_order" TEXT,
    "product_message_type" TEXT,
    "product_min_volume_size" TEXT,
    "product_minimum_storage_volume" TEXT,
    "product_network_performance" TEXT,
    "product_normalization_size_factor" TEXT,
    "product_operating_system" TEXT,
    "product_operation" TEXT,
    "product_operations_support" TEXT,
    "product_ops_items" TEXT,
    "product_origin" TEXT,
    "product_origination_id_type" TEXT,
    "product_overage_type" TEXT,
    "product_overhead" TEXT,
    "product_pack_size" TEXT,
    "product_parameter_type" TEXT,
    "product_physical_processor" TEXT,
    "product_platofeaturetype" TEXT,
    "product_platopricingtype" TEXT,
    "product_port_speed" TEXT,
    "product_pre_installed_sw" TEXT,
    "product_pricingplan" TEXT,
    "product_proactive_guidance" TEXT,
    "product_processor_architecture" TEXT,
    "product_processor_features" TEXT,
    "product_product_family" TEXT,
    "product_product_type" TEXT,
    "product_programmatic_case_management" TEXT,
    "product_provider" TEXT,
    "product_provisioned" TEXT,
    "product_purchaseterm" TEXT,
    "product_q_present" TEXT,
    "product_queue_type" TEXT,
    "product_ratetype" TEXT,
    "product_recipient" TEXT,
    "product_region" TEXT,
    "product_region_code" TEXT,
    "product_replication_type" TEXT,
    "product_request_description" TEXT,
    "product_request_type" TEXT,
    "product_resource_price_group" TEXT,
    "product_resource_type" TEXT,
    "product_rootvolume" TEXT,
    "product_route_type" TEXT,
    "product_routing_target" TEXT,
    "product_routing_type" TEXT,
    "product_running_mode" TEXT,
    "product_scan_type" TEXT,
    "product_servicecode" TEXT,
    "product_servicename" TEXT,
    "product_sku" TEXT,
    "product_software_included" TEXT,
    "product_standard_group" TEXT,
    "product_standard_storage" TEXT,
    "product_steps" TEXT,
    "product_storage" TEXT,
    "product_storage_class" TEXT,
    "product_storage_media" TEXT,
    "product_storage_type" TEXT,
    "product_subscription_type" TEXT,
    "product_subservice" TEXT,
    "product_technical_support" TEXT,
    "product_tenancy" TEXT,
    "product_thirdparty_software_support" TEXT,
    "product_throughput" TEXT,
    "product_throughput_capacity" TEXT,
    "product_tickettype" TEXT,
    "product_tiertype" TEXT,
    "product_time_window" TEXT,
    "product_to_location" TEXT,
    "product_to_location_type" TEXT,
    "product_to_region_code" TEXT,
    "product_training" TEXT,
    "product_transfer_type" TEXT,
    "product_type" TEXT,
    "product_type_description" TEXT,
    "product_updates" TEXT,
    "product_usage_group" TEXT,
    "product_usage_volume" TEXT,
    "product_usagetype" TEXT,
    "product_uservolume" TEXT,
    "product_vaulttype" TEXT,
    "product_vcpu" TEXT,
    "product_version" TEXT,
    "product_virtual_interface_type" TEXT,
    "product_volume_api_name" TEXT,
    "product_volume_type" TEXT,
    "product_vpcnetworkingsupport" TEXT,
    "product_who_can_open_cases" TEXT,
    "product_with_active_users" TEXT,
    "pricing_lease_contract_length" TEXT,
    "pricing_offering_class" TEXT,
    "pricing_purchase_option" TEXT,
    "pricing_rate_code" TEXT,
    "pricing_rate_id" TEXT,
    "pricing_currency" TEXT,
    "pricing_public_on_demand_cost" DOUBLE PRECISION,
    "pricing_public_on_demand_rate" TEXT,
    "pricing_term" TEXT,
    "pricing_unit" TEXT,
    "reservation_amortized_upfront_cost_for_usage" DOUBLE PRECISION,
    "reservation_amortized_upfront_fee_for_billing_period" DOUBLE PRECISION,
    "reservation_effective_cost" DOUBLE PRECISION,
    "reservation_end_time" TEXT,
    "reservation_modification_status" TEXT,
    "reservation_net_amortized_upfront_cost_for_usage" DOUBLE PRECISION,
    "reservation_net_amortized_upfront_fee_for_billing_period" DOUBLE PRECISION,
    "reservation_net_effective_cost" DOUBLE PRECISION,
    "reservation_net_recurring_fee_for_usage" DOUBLE PRECISION,
    "reservation_net_unused_amortized_upfront_fee_for_billing_period" DOUBLE PRECISION,
    "reservation_net_unused_recurring_fee" DOUBLE PRECISION,
    "reservation_net_upfront_value" DOUBLE PRECISION,
    "reservation_normalized_units_per_reservation" TEXT,
    "reservation_number_of_reservations" TEXT,
    "reservation_recurring_fee_for_usage" DOUBLE PRECISION,
    "reservation_reservation_a_r_n" TEXT,
    "reservation_start_time" TEXT,
    "reservation_subscription_id" TEXT,
    "reservation_total_reserved_normalized_units" TEXT,
    "reservation_total_reserved_units" TEXT,
    "reservation_units_per_reservation" TEXT,
    "reservation_unused_amortized_upfront_fee_for_billing_period" DOUBLE PRECISION,
    "reservation_unused_normalized_unit_quantity" DOUBLE PRECISION,
    "reservation_unused_quantity" DOUBLE PRECISION,
    "reservation_unused_recurring_fee" DOUBLE PRECISION,
    "reservation_upfront_value" DOUBLE PRECISION,
    "discount_edp_discount" DOUBLE PRECISION,
    "discount_private_rate_discount" DOUBLE PRECISION,
    "discount_total_discount" DOUBLE PRECISION,
    "savings_plan_total_commitment_to_date" DOUBLE PRECISION,
    "savings_plan_savings_plan_a_r_n" TEXT,
    "savings_plan_savings_plan_rate" DOUBLE PRECISION,
    "savings_plan_used_commitment" DOUBLE PRECISION,
    "savings_plan_savings_plan_effective_cost" DOUBLE PRECISION,
    "savings_plan_amortized_upfront_commitment_for_billing_period" DOUBLE PRECISION,
    "savings_plan_recurring_commitment_for_billing_period" DOUBLE PRECISION,
    "savings_plan_start_time" TEXT,
    "savings_plan_end_time" TEXT,
    "savings_plan_instance_type_family" TEXT,
    "savings_plan_offering_type" TEXT,
    "savings_plan_payment_option" TEXT,
    "savings_plan_purchase_term" TEXT,
    "savings_plan_region" TEXT,
    "savings_plan_net_savings_plan_effective_cost" DOUBLE PRECISION,
    "savings_plan_net_amortized_upfront_commitment" DOUBLE PRECISION,
    "savings_plan_net_recurring_commitment" DOUBLE PRECISION
) PARTITION BY RANGE (line_item_usage_start_date);

-- CreateIndex

CREATE INDEX "aws_cost_and_usage_orgId_pullFromIntegrationId_idx" ON "aws_cost_and_usage"("orgId", "pullFromIntegrationId");
CREATE UNIQUE INDEX "aws_cost_and_usage_id_key" ON "aws_cost_and_usage"("id","line_item_usage_start_date");



-- CreatePartition
CREATE TABLE aws_cost_and_usage_y2023m01 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-01-01 00:00:00') TO ('2023-02-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m02 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-02-01 00:00:00') TO ('2023-03-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m03 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-03-01 00:00:00') TO ('2023-04-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m04 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-04-01 00:00:00') TO ('2023-05-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m05 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-05-01 00:00:00') TO ('2023-06-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m06 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-06-01 00:00:00') TO ('2023-07-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m07 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-07-01 00:00:00') TO ('2023-08-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m08 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-08-01 00:00:00') TO ('2023-09-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m09 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-09-01 00:00:00') TO ('2023-10-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m10 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-10-01 00:00:00') TO ('2023-11-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m11 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-11-01 00:00:00') TO ('2023-12-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2023m12 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2023-12-01 00:00:00') TO ('2024-01-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m01 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-01-01 00:00:00') TO ('2024-02-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m02 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-02-01 00:00:00') TO ('2024-03-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m03 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-03-01 00:00:00') TO ('2024-04-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m04 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-04-01 00:00:00') TO ('2024-05-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m05 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-05-01 00:00:00') TO ('2024-06-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m06 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-06-01 00:00:00') TO ('2024-07-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m07 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-07-01 00:00:00') TO ('2024-08-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m08 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-08-01 00:00:00') TO ('2024-09-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m09 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-09-01 00:00:00') TO ('2024-10-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m10 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-10-01 00:00:00') TO ('2024-11-01 00:00:00');
CREATE TABLE aws_cost_and_usage_y2024m11 PARTITION OF aws_cost_and_usage FOR VALUES FROM ('2024-11-01 00:00:00') TO ('2024-12-01 00:00:00');
-- The next partition will be created by the job with the API from repo cloud-discovery-v2: <host>/api/cost-usage/create-partition
-- Default partition for any dates not covered by the above partitions
CREATE TABLE aws_cost_and_usage_default PARTITION OF aws_cost_and_usage DEFAULT;
