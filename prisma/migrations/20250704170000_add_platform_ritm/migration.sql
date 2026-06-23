-- Add the platform column
ALTER TABLE cloud_provider_driver."reserved_instance_type_mapping"
ADD COLUMN "platform" TEXT;

-- Drop the old unique constraint/index if it exists
DROP INDEX IF EXISTS cloud_provider_driver."reserved_instance_type_mapping_name_year_provider_regionId_key";

-- Add the new unique constraint including platform
CREATE UNIQUE INDEX "reserved_instance_type_mapping_name_year_provider_regionId_platform_key"
ON cloud_provider_driver."reserved_instance_type_mapping" (name, year, provider, "regionId", platform);
