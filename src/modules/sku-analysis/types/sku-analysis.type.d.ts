type AWSPaymentType =
  | 'OnDemand'
  | 'Spot'
  | 'Reserved1yrStandardNoUpfront'
  | 'Reserved1yrStandardPartialUpfront'
  | 'Reserved1yrStandardAllUpfront'
  | 'Reserved3yrStandardNoUpfront'
  | 'Reserved3yrStandardPartialUpfront'
  | 'Reserved3yrStandardAllUpfront'
  | 'Reserved1yrConvertibleNoUpfront'
  | 'Reserved1yrConvertiblePartialUpfront'
  | 'Reserved1yrConvertibleAllUpfront'
  | 'Reserved3yrConvertibleNoUpfront'
  | 'Reserved3yrConvertiblePartialUpfront'
  | 'Reserved3yrConvertibleAllUpfront'
  | 'SavingsCompute1yrNoUpfront'
  | 'SavingsCompute1yrPartialUpfront'
  | 'SavingsCompute1yrAllUpfront'
  | 'SavingsCompute3yrNoUpfront'
  | 'SavingsCompute3yrPartialUpfront'
  | 'SavingsCompute3yrAllUpfront'
  | 'SavingsInstance1yrNoUpfront'
  | 'SavingsInstance1yrPartialUpfront'
  | 'SavingsInstance1yrAllUpfront'
  | 'SavingsInstance3yrNoUpfront'
  | 'SavingsInstance3yrPartialUpfront'
  | 'SavingsInstance3yrAllUpfront'

type GCPPaymentType =
  | 'OnDemand'
  | 'Spot'
  | 'SustainedDiscounts50'
  | 'SustainedDiscounts75'
  | 'SustainedDiscounts100'
  | 'Commit1Yr'
  | 'Commit3Yr'

type AzurePaymentType =
  | 'payasyougo'
  | 'reserved1y'
  | 'reserved3y'
  | 'savingsplan1y'
  | 'savingsplan3y'

interface ResponseData {
  [key: string]: any
}

type RegionInfo = { name: string; code: string }

type SkuAwsDto =
  | SkuAwsEc2RegionChangesDto
  | SkuAwsEc2ProviderChangesDto
  | SkuAwsEc2PlatformChangesDto
  | SkuAwsRdsRegionChangesDto
  | SkuAwsRdsProviderChangesDto
  | SkuAwsRdsPlatformChangesDto

type SkuAzureDto =
  | SkuAzureVmRegionChangesDto
  | SkuAzureVmProviderChangesDto
  | SkuAzureVmPlatformChangesDto

type SkuGcpDto =
  | SkuGcpComputeRegionChangesDto
  | SkuGcpComputeProviderChangesDto
  | SkuGcpComputePlatformChangesDto

type SkuServiceSpecificDto = SkuAwsDto | SkuAzureDto | SkuGcpDto

type SkuDtoFactory<T extends SkuServiceSpecificDto> = (
  instanceType?: string,
  regionId?: string,
) => T

interface ProviderComparisonResult {
  provider: CloudProvider
  name: string
  regionId: string
  operatingSystem?: string
  vCPUs: number
  memoryInMB: number
  paymentType: string
  pricePerHour: number
  pricePerMonth: number
  databaseEngine?: string
}

interface SkuNode {
  provider: CloudProvider
  integrationId: string
  integrationName: string
  id: string
  resourceName: string
  instanceType?: string
  vmName?: string
  regionId: string
  cloudId: string
  instancePrice?: number
  linuxPrice?: number
  serviceType?: SkuServiceType
}
