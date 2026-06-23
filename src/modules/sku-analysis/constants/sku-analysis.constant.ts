import {
  SkuTimeOption,
  SkuVmRecommendationType,
  VmTierStatus,
} from '../enums/sku-analysis.enums'

export const AwsRegionMapping: { [key: string]: string } = {
  'us-east-1': 'US East (Virginia)',
  'us-east-2': 'US East (Ohio)',
  'us-west-1': 'US West (N. California)',
  'us-west-2': 'US West (Oregon)',
  'us-gov-east-1': 'AWS GovCloud (US-East)',
  'us-gov-west-1': 'AWS GovCloud (US-West)',
  'mx-central-1': 'Mexico (Central)',
  'ca-central-1': 'Canada (Central)',
  'ca-west-1': 'Canada West (Calgary)',
  'eu-west-1': 'Europe (Ireland)',
  'eu-west-2': 'Europe (London)',
  'eu-west-3': 'Europe (Paris)',
  'eu-central-1': 'Europe (Frankfurt)',
  'eu-central-2': 'Europe (Zurich)',
  'eu-north-1': 'Europe (Stockholm)',
  'eu-south-1': 'Europe (Milan)',
  'eu-south-2': 'Europe (Spain)',
  'af-south-1': 'Africa (Cape Town)',
  'sa-east-1': 'South America (São Paulo)',
  'ap-east-1': 'Asia Pacific (Hong Kong)',
  'ap-south-1': 'Asia Pacific (Mumbai)',
  'ap-south-2': 'Asia Pacific (Hyderabad)',
  'ap-southeast-1': 'Asia Pacific (Singapore)',
  'ap-southeast-2': 'Asia Pacific (Sydney)',
  'ap-southeast-3': 'Asia Pacific (Jakarta)',
  'ap-southeast-4': 'Asia Pacific (Melbourne)',
  'ap-southeast-5': 'Asia Pacific (Malaysia)',
  'ap-northeast-1': 'Asia Pacific (Tokyo)',
  'ap-northeast-2': 'Asia Pacific (Seoul)',
  'ap-northeast-3': 'Asia Pacific (Osaka)',
  'ap-southeast-7': 'Asia Pacific (Thailand)',
  'il-central-1': 'Israel (Tel Aviv)',
  'me-south-1': 'Middle East (Bahrain)',
  'me-central-1': 'Middle East (UAE)',
}

export const AzureRegionMapping: { [key: string]: string } = {
  australiacentral: 'Australia Central',
  australiacentral2: 'Australia Central 2',
  australiaeast: 'Australia East',
  australiasoutheast: 'Australia Southeast',
  brazilsouth: 'Brazil South',
  brazilsoutheast: 'Brazil Southeast',
  canadacentral: 'Canada Central',
  canadaeast: 'Canada East',
  centralindia: 'Central India',
  centralus: 'Central US (Iowa)',
  eastasia: 'East Asia',
  eastus: 'East US (Virginia)',
  eastus2: 'East US 2 (Virginia)',
  francecentral: 'France Central (Paris)',
  francesouth: 'France South (Marseille)',
  germanynorth: 'Germany North (Berlin)',
  germanywestcentral: 'Germany West Central (Frankfurt)',
  israelcentral: 'Israel Central (Modiin area)',
  italynorth: 'Italy North (Milan)',
  japaneast: 'Japan East (Tokyo, Saitama)',
  japanwest: 'Japan West (Osaka)',
  jioindiawest: 'Jio India West (Jamnagar)',
  koreacentral: 'Korea Central (Seoul)',
  koreasouth: 'Korea South (Busan)',
  mexicocentral: 'Mexico Central (Querétaro State)',
  northcentralus: 'North Central US (Illinois)',
  northeurope: 'North Europe (Ireland)',
  norwayeast: 'Norway East (Norway)',
  norwaywest: 'Norway West (Norway)',
  polandcentral: 'Poland Central (Warsaw)',
  qatarcentral: 'Qatar Central (Doha)',
  southafricanorth: 'South Africa North (Johannesburg)',
  southafricawest: 'South Africa West (Cape Town)',
  southcentralus: 'South Central US (Texas)',
  southeastasia: 'Southeast Asia (Singapore)',
  southindia: 'South India (Chennai)',
  spaincentral: 'Spain Central (Madrid)',
  swedencentral: 'Sweden Central (Gavle)',
  switzerlandnorth: 'Switzerland North (Zurich)',
  switzerlandwest: 'Switzerland West (Geneva)',
  uaecentral: 'UAE Central (Abu Dhabi)',
  uaenorth: 'UAE North (Dubai)',
  uksouth: 'UK South (London)',
  ukwest: 'UK West (Cardiff)',
  usgovarizona: 'US Gov Arizona',
  usgovtexas: 'US Gov Texas',
  usgovvirginia: 'US Gov Virginia',
  westcentralus: 'West Central US (Wyoming)',
  westeurope: 'West Europe (Netherlands)',
  westindia: 'West India (Mumbai)',
  westus: 'West US (California)',
  westus2: 'West US 2 (Washington)',
  westus3: 'West US 3 (Phoenix)',
}

export const GcpRegionMapping: { [key: string]: string } = {
  'us-west2': 'California (Los Angeles)',
  'us-central1': 'Iowa (Council Bluffs)',
  'northamerica-south1': 'Mexico (Querétaro)',
  'us-west4': 'Nevada (Las Vegas)',
  'us-east5': 'Ohio (Columbus)',
  'northamerica-northeast2': 'Ontario (Toronto)',
  'us-west1': 'Oregon (The Dalles)',
  'northamerica-northeast1': 'Québec (Montréal)',
  'us-east1': 'South Carolina (Moncks Corner)',
  'us-south1': 'Texas (Dallas)',
  'us-west3': 'Utah (Salt Lake City)',
  'us-east4': 'Virginia (Ashburn)',
  'europe-west1': 'Belgium (St. Ghislain)',
  'europe-west2': 'England (London)',
  'europe-north1': 'Finland (Hamina)',
  'europe-west9': 'France (Paris)',
  'europe-west10': 'Germany (Berlin)',
  'europe-west3': 'Germany (Frankfurt)',
  'europe-west12': 'Italy (Turin)',
  'europe-west8': 'Italy (Milan)',
  'europe-west4': 'Netherlands (Eemshaven)',
  'europe-central2': 'Poland (Warsaw)',
  'europe-southwest1': 'Spain (Madrid)',
  'europe-west6': 'Switzerland (Zurich)',
  'australia-southeast1': 'Australia (Sydney)',
  'australia-southeast2': 'Australia (Melbourne)',
  'asia-east2': 'Hong Kong (Hong Kong)',
  'asia-south1': 'India (Mumbai)',
  'asia-south2': 'India (Delhi)',
  'asia-southeast2': 'Indonesia (Jakarta)',
  'asia-northeast1': 'Japan (Tokyo)',
  'asia-northeast2': 'Japan (Osaka)',
  'asia-southeast1': 'Singapore (Jurong West)',
  'asia-northeast3': 'South Korea (Seoul)',
  'asia-east1': 'Taiwan (Changhua County)',
  'me-west1': 'Israel (Tel Aviv)',
  'me-central1': 'Qatar (Doha)',
  'me-central2': 'Saudi Arabia (Dammam)',
  'africa-south1': 'South Africa (Johannesburg)',
  'southamerica-east1': 'Brazil (Osasco, São Paulo)',
  'southamerica-west1': 'Chile (Santiago)',
}

export const AwsEc2PaymentTypes = [
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 1,
    Upfront: 'PartialUpfront',
    Name: 'Reserved1yrStandardPartialUpfront',
    DisplayName: '1yr Reserved Standard Partial Upfront',
    DatabaseField: 'Reserved1yrStandardPartialUpfrontEffectiveHour',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 1,
    Upfront: 'PartialUpfront',
    Name: 'SavingsCompute1yrPartialUpfront',
    DisplayName: '1yr Compute Savings Plan Partial Upfront',
    DatabaseField: 'SavingsCompute1yrPartialUpfront',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 1,
    Upfront: 'NoUpfront',
    Name: 'SavingsCompute1yrNoUpfront',
    DisplayName: '1yr Compute Savings Plan No Upfront',
    DatabaseField: 'SavingsCompute1yrNoUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 3,
    Upfront: 'NoUpfront',
    Name: 'Reserved3yrConvertibleNoUpfront',
    DisplayName: '3yr Reserved Convertible No Upfront',
    DatabaseField: 'Reserved3yrConvertibleNoUpfrontHour',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 3,
    Upfront: 'AllUpfront',
    Name: 'Reserved3yrConvertibleAllUpfront',
    DisplayName: '3yr Reserved Convertible All Upfront',
    DatabaseField: 'Reserved3yrConvertibleAllUpfrontEffectiveHour',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 3,
    Upfront: 'NoUpfront',
    Name: 'SavingsInstance3yrNoUpfront',
    DisplayName: '3yr Instance Savings Plan No Upfront',
    DatabaseField: 'SavingsInstance3yrNoUpfront',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 1,
    Upfront: 'NoUpfront',
    Name: 'SavingsInstance1yrNoUpfront',
    DisplayName: '1yr Instance Savings Plan No Upfront',
    DatabaseField: 'SavingsInstance1yrNoUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 1,
    Upfront: 'AllUpfront',
    Name: 'Reserved1yrConvertibleAllUpfront',
    DisplayName: '1yr Reserved Convertible All Upfront',
    DatabaseField: 'Reserved1yrConvertibleAllUpfrontEffectiveHour',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 3,
    Upfront: 'PartialUpfront',
    Name: 'Reserved3yrConvertiblePartialUpfront',
    DisplayName: '3yr Reserved Convertible Partial Upfront',
    DatabaseField: 'Reserved3yrConvertiblePartialUpfrontEffectiveHour',
  },
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 3,
    Upfront: 'AllUpfront',
    Name: 'Reserved3yrStandardAllUpfront',
    DisplayName: '3yr Reserved Standard All Upfront',
    DatabaseField: 'Reserved3yrStandardAllUpfrontEffectiveHour',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 3,
    Upfront: 'PartialUpfront',
    Name: 'SavingsCompute3yrPartialUpfront',
    DisplayName: '3yr Compute Savings Plan Partial Upfront',
    DatabaseField: 'SavingsCompute3yrPartialUpfront',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 3,
    Upfront: 'AllUpfront',
    Name: 'SavingsCompute3yrAllUpfront',
    DisplayName: '3yr Compute Savings Plan All Upfront',
    DatabaseField: 'SavingsCompute3yrAllUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 3,
    Upfront: 'NoUpfront',
    Name: 'Reserved3yrStandardNoUpfront',
    DisplayName: '3yr Reserved Standard No Upfront',
    DatabaseField: 'Reserved3yrStandardNoUpfrontHour',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 3,
    Upfront: 'AllUpfront',
    Name: 'SavingsInstance3yrAllUpfront',
    DisplayName: '3yr Instance Savings Plan All Upfront',
    DatabaseField: 'SavingsInstance3yrAllUpfront',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 1,
    Upfront: 'AllUpfront',
    Name: 'SavingsCompute1yrAllUpfront',
    DisplayName: '1yr Compute Savings Plan All Upfront',
    DatabaseField: 'SavingsCompute1yrAllUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 3,
    Upfront: 'PartialUpfront',
    Name: 'Reserved3yrStandardPartialUpfront',
    DisplayName: '3yr Reserved Standard Partial Upfront',
    DatabaseField: 'Reserved3yrStandardPartialUpfrontEffectiveHour',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 1,
    Upfront: 'NoUpfront',
    Name: 'Reserved1yrConvertibleNoUpfront',
    DisplayName: '1yr Reserved Convertible No Upfront',
    DatabaseField: 'Reserved1yrConvertibleNoUpfrontHour',
  },
  {
    Type: 'Savings',
    SubType: 'Compute',
    Years: 3,
    Upfront: 'NoUpfront',
    Name: 'SavingsCompute3yrNoUpfront',
    DisplayName: '3yr Compute Savings Plan No Upfront',
    DatabaseField: 'SavingsCompute3yrNoUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 1,
    Upfront: 'NoUpfront',
    Name: 'Reserved1yrStandardNoUpfront',
    DisplayName: '1yr Reserved Standard No Upfront',
    DatabaseField: 'Reserved1yrStandardNoUpfrontHour',
  },
  {
    Type: 'Reserved',
    SubType: 'Standard',
    Years: 1,
    Upfront: 'AllUpfront',
    Name: 'Reserved1yrStandardAllUpfront',
    DisplayName: '1yr Reserved Standard All Upfront',
    DatabaseField: 'Reserved1yrStandardAllUpfrontEffectiveHour',
  },
  {
    Type: 'Spot',
    Name: 'Spot',
    DisplayName: 'Spot',
    DatabaseField: 'SpotAvgPrice',
  },
  {
    Type: 'OnDemand',
    Name: 'OnDemand',
    DisplayName: 'On-Demand',
    DatabaseField: 'OnDemandHour',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 3,
    Upfront: 'PartialUpfront',
    Name: 'SavingsInstance3yrPartialUpfront',
    DisplayName: '3yr Instance Savings Plan Partial Upfront',
    DatabaseField: 'SavingsInstance3yrPartialUpfront',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 1,
    Upfront: 'AllUpfront',
    Name: 'SavingsInstance1yrAllUpfront',
    DisplayName: '1yr Instance Savings Plan All Upfront',
    DatabaseField: 'SavingsInstance1yrAllUpfront',
  },
  {
    Type: 'Reserved',
    SubType: 'Convertible',
    Years: 1,
    Upfront: 'PartialUpfront',
    Name: 'Reserved1yrConvertiblePartialUpfront',
    DisplayName: '1yr Reserved Convertible Partial Upfront',
    DatabaseField: 'Reserved1yrConvertiblePartialUpfrontEffectiveHour',
  },
  {
    Type: 'Savings',
    SubType: 'Instance',
    Years: 1,
    Upfront: 'PartialUpfront',
    Name: 'SavingsInstance1yrPartialUpfront',
    DisplayName: '1yr Instance Savings Plan Partial Upfront',
    DatabaseField: 'SavingsInstance1yrPartialUpfront',
  },
]

export const AwsEc2OperatingSystems = {
  LINUX: {
    name: 'Linux',
    operatingSystem: 'Linux',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  LINUX_SQL_ENT: {
    name: 'Linux / SQL Ent',
    operatingSystem: 'Linux',
    preInstalledSoftware: 'SQL Ent',
    bringYourOwnLicense: false,
  },
  LINUX_SQL_STD: {
    name: 'Linux / SQL Std',
    operatingSystem: 'Linux',
    preInstalledSoftware: 'SQL Std',
    bringYourOwnLicense: false,
  },
  LINUX_SQL_WEB: {
    name: 'Linux / SQL Web',
    operatingSystem: 'Linux',
    preInstalledSoftware: 'SQL Web',
    bringYourOwnLicense: false,
  },
  MACOS: {
    name: 'MacOS',
    operatingSystem: 'MacOS',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  RHEL: {
    name: 'RHEL',
    operatingSystem: 'RHEL',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  RHEL_SQL_ENT: {
    name: 'RHEL / SQL Ent',
    operatingSystem: 'RHEL',
    preInstalledSoftware: 'SQL Ent',
    bringYourOwnLicense: false,
  },
  RHEL_SQL_STD: {
    name: 'RHEL / SQL Std',
    operatingSystem: 'RHEL',
    preInstalledSoftware: 'SQL Std',
    bringYourOwnLicense: false,
  },
  RHEL_SQL_WEB: {
    name: 'RHEL / SQL Web',
    operatingSystem: 'RHEL',
    preInstalledSoftware: 'SQL Web',
    bringYourOwnLicense: false,
  },
  RED_HAT_ENTERPRISE_LINUX_WITH_HA: {
    name: 'Red Hat Enterprise Linux with HA',
    operatingSystem: 'Red Hat Enterprise Linux with HA',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_ENT: {
    name: 'Red Hat Enterprise Linux with HA / SQL Ent',
    operatingSystem: 'Red Hat Enterprise Linux with HA',
    preInstalledSoftware: 'SQL Ent',
    bringYourOwnLicense: false,
  },
  RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_STD: {
    name: 'Red Hat Enterprise Linux with HA / SQL Std',
    operatingSystem: 'Red Hat Enterprise Linux with HA',
    preInstalledSoftware: 'SQL Std',
    bringYourOwnLicense: false,
  },
  SUSE: {
    name: 'SUSE',
    operatingSystem: 'SUSE',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  UBUNTU_PRO: {
    name: 'Ubuntu Pro',
    operatingSystem: 'Ubuntu Pro',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  WINDOWS: {
    name: 'Windows',
    operatingSystem: 'Windows',
    preInstalledSoftware: '',
    bringYourOwnLicense: false,
  },
  WINDOWS_BYOL: {
    name: 'Windows / BYOL (bring your own license)',
    operatingSystem: 'Windows',
    preInstalledSoftware: '',
    bringYourOwnLicense: true,
  },
  WINDOWS_SQL_ENT: {
    name: 'Windows / SQL Ent',
    operatingSystem: 'Windows',
    preInstalledSoftware: 'SQL Ent',
    bringYourOwnLicense: false,
  },
  WINDOWS_SQL_STD: {
    name: 'Windows / SQL Std',
    operatingSystem: 'Windows',
    preInstalledSoftware: 'SQL Std',
    bringYourOwnLicense: false,
  },
  WINDOWS_SQL_WEB: {
    name: 'Windows / SQL Web',
    operatingSystem: 'Windows',
    preInstalledSoftware: 'SQL Web',
    bringYourOwnLicense: false,
  },
} as const

export const GcpComputeOperatingSystems = {
  LINUX: {
    name: 'Linux',
    operatingSystem: 'Linux',
  },
  RHEL: {
    name: 'RHEL',
    operatingSystem: 'RHEL',
  },
  RHEL_ELS: {
    name: 'RHEL ELS',
    operatingSystem: 'RHEL ELS',
  },
  RHEL_WITH_HA_SAP: {
    name: 'RHEL with HA / SAP',
    operatingSystem: 'RHEL with HA / SAP',
  },
  SLES: {
    name: 'SLES',
    operatingSystem: 'SLES',
  },
  SLES_SAP: {
    name: 'SLES / SAP',
    operatingSystem: 'SLES / SAP',
  },
  UBUNTU_PRO: {
    name: 'Ubuntu Pro',
    operatingSystem: 'Ubuntu Pro',
  },
  WINDOWS: {
    name: 'Windows',
    operatingSystem: 'Windows',
  },
  WINDOWS_SQL_SERVER_ENT: {
    name: 'Windows / SQL Server Ent',
    operatingSystem: 'Windows / SQL Server Ent',
  },
  WINDOWS_SQL_SERVER_STD: {
    name: 'Windows / SQL Server Std',
    operatingSystem: 'Windows / SQL Server Std',
  },
  WINDOWS_SQL_SERVER_WEB: {
    name: 'Windows / SQL Server Web',
    operatingSystem: 'Windows / SQL Server Web',
  },
} as const

export const AzureVmPaymentTypes = [
  {
    Name: 'Payasyougo',
    DisplayName: 'Pay as you go',
  },
  {
    Name: 'Reserved1y',
    DisplayName: 'Reserved 1 Year',
  },
  {
    Name: 'Reserved3y',
    DisplayName: 'Reserved 3 Year',
  },
  {
    Name: 'Savingsplan1y',
    DisplayName: 'Savings Plan 1 Year',
  },
  {
    Name: 'Savingsplan3y',
    DisplayName: 'Savings Plan 3 Year',
  },
]

export const GcpComputePaymentTypes = [
  {
    Type: 'OnDemand',
    Name: 'OnDemand',
    DisplayName: 'On Demand',
    DisplayNameShort: 'On Demand',
    DatabaseField: 'PriceOnDemand',
  },
  {
    Type: 'SustainedDiscount',
    Usage: 1,
    Name: 'SustainedDiscounts100',
    DisplayName: '100% Monthly Usage Sustained Discount',
    DisplayNameShort: '100% Monthly SUD',
    DatabaseField: 'PriceOnDemand',
  },
  {
    Type: 'SustainedDiscount',
    Usage: 0.75,
    Name: 'SustainedDiscounts75',
    DisplayName: '75% Monthly Usage Sustained Discount',
    DisplayNameShort: '75% Monthly SUD',
    DatabaseField: 'PriceOnDemand',
  },
  {
    Type: 'SustainedDiscount',
    Usage: 0.5,
    Name: 'SustainedDiscounts50',
    DisplayName: '50% Monthly Usage Sustained Discount',
    DisplayNameShort: '50% Monthly SUD',
    DatabaseField: 'PriceOnDemand',
  },
  {
    Type: 'Spot',
    Name: 'Spot',
    DisplayName: 'Spot',
    DisplayNameShort: 'Spot',
    DatabaseField: 'PriceSpot',
  },
  {
    Type: 'Commit',
    Years: 1,
    Name: 'Commit1Yr',
    DisplayName: '1 Year Commit',
    DisplayNameShort: '1 Year Commit',
    DatabaseField: 'PriceCommit1Yr',
  },
  {
    Type: 'Commit',
    Years: 3,
    Name: 'Commit3Yr',
    DisplayName: '3 Year Commit',
    DisplayNameShort: '3 Year Commit',
    DatabaseField: 'PriceCommit3Yr',
  },
]

export const SkuTimeOptionLabel = {
  [SkuTimeOption.HOUR]: 'Per Hour',
  [SkuTimeOption.DAY]: 'Per Day',
  [SkuTimeOption.MONTH]: 'Per Month',
  [SkuTimeOption.YEAR]: 'Per Year',
}

export const SkuAzureVmRecommendationTypeLabel = {
  [SkuVmRecommendationType.Generic]: 'Generic',
  [SkuVmRecommendationType.Disk]: 'Disk intensive VMs',
  [SkuVmRecommendationType.Network]: 'Network intensive VMs',
  [SkuVmRecommendationType.GPU]: 'GPU intensive VMs',
}

export const VM_TIER_MAP: { [key: string]: VmTierStatus } = {
  Basic: VmTierStatus.OBSOLETE,
  Standard: VmTierStatus.RECOMMENDED,
}

export const VM_BASIC_LABELS = {
  vmTier: { key: 'vmTier', label: 'VM Tier' },
  vCPUs: { key: 'vCPUs', label: 'vCPUs' },
  memoryInGiB: { key: 'memoryInGiB', label: 'Memory (GiB)' },
  cpuArchitecture: { key: 'cpuArchitecture', label: 'CPU Architecture' },
}

export const VM_STORAGE = { key: 'storage', label: 'Storage' }

export const VM_NETWORKING = {
  key: 'networking',
  label: 'Networking & Connectivity',
}

export const VM_PERFORMANCE = {
  key: 'performance',
  label: 'Performance Metrics',
}

export const VM_STORAGE_LABELS = {
  osDiskSize: { key: 'osDiskSize', label: 'OS Disk Size (GiB)' },
  resourceDiskSize: {
    key: 'resourceDiskSize',
    label: 'Resource Disk Size (GiB)',
  },
  maxDisks: { key: 'maxDisks', label: 'Max Disks' },
  supportPremiumDisk: {
    key: 'supportPremiumDisk',
    label: 'Supports Premium Disk',
  },
  combinedIOPS: { key: 'combinedIOPS', label: 'Combined IOPS' },
  uncachedDiskIOPS: { key: 'uncachedDiskIOPS', label: 'Uncached Disk IOPS' },
  combinedWrite: { key: 'combinedWrite', label: 'Combined Write' },
  combinedRead: { key: 'combinedRead', label: 'Combined Read' },
}

export const VM_NETWORKING_LABELS = {
  maxNetworkInterfaces: {
    key: 'maxNetworkInterfaces',
    label: 'Max Network Interfaces',
  },
  rdmaEnabled: { key: 'rdmaEnabled', label: 'RDMA Enabled' },
  acceleratedNetworking: {
    key: 'acceleratedNetworking',
    label: 'Accelerated Networking',
  },
}

export const VM_PERFORMANCE_LABELS = {
  hyperVGen: { key: 'hyperVGen', label: 'Hyper-V Generation' },
  acus: { key: 'acus', label: 'ACUs' },
}

export const INSTANCE_BASIC_LABELS = {
  instanceFamily: { key: 'instanceFamily', label: 'Instance Family' },
  vCPUs: { key: 'vCPUs', label: 'vCPUs' },
  memoryInGiB: { key: 'memoryInGiB', label: 'Memory (GiB)' },
  processor: { key: 'processor', label: 'Processor' },
  cpuArchitecture: { key: 'cpuArchitecture', label: 'CPU Architecture' },
}

export const EC2_EBS = { key: 'ebs', label: 'EBS (Elastic Block Store)' }

export const EC2_EBS_LABELS = {
  ebsOptimized: { key: 'ebsOptimized', label: 'EBS Optimized Support' },
  ebsEncryption: { key: 'ebsEncryption', label: 'EBS Encryption Support' },
  ebsDedicatedThroughput: {
    key: 'ebsDedicatedThroughput',
    label: 'EBS Dedicated Throughput (Mbps)',
  },
  ebsOptimizedBaselineBandwidthInMbps: {
    key: 'ebsOptimizedBaselineBandwidthInMbps',
    label: 'Baseline Bandwidth (Mbps)',
  },
  ebsOptimizedBaselineThroughputInMbps: {
    key: 'ebsOptimizedBaselineThroughputInMbps',
    label: 'Baseline Throughput (Mbps)',
  },
  ebsOptimizedBaselineIOPS: {
    key: 'ebsOptimizedBaselineIOPS',
    label: 'Baseline IOPS',
  },
  ebsOptimizedMaxIOPS: { key: 'ebsOptimizedMaxIOPS', label: 'Max IOPS' },
  ebsOptimizedMaxBandwidthInMbps: {
    key: 'ebsOptimizedMaxBandwidthInMbps',
    label: 'Max Bandwidth (Mbps)',
  },
  ebsOptimizedMaxThroughputInMbps: {
    key: 'ebsOptimizedMaxThroughputInMbps',
    label: 'Max Throughput (Mbps)',
  },
  ebsNVMe: { key: 'ebsNVMe', label: 'NVMe Support' },
}

export const EC2_NETWORKING = { key: 'networking', label: 'Networking' }

export const EC2_NETWORKING_LABELS = {
  networkingPerformance: {
    key: 'networkingPerformance',
    label: 'Networking Performance',
  },
  networkingEnhancedSupport: {
    key: 'networkingEnhancedSupport',
    label: 'Enhanced Networking Support',
  },
  networkingMaxInterfaces: {
    key: 'networkingMaxInterfaces',
    label: 'Max Network Interfaces',
  },
  networkingMaxCards: { key: 'networkingMaxCards', label: 'Max Network Cards' },
  networkingIPv4AddressPerInterface: {
    key: 'networkingIPv4AddressPerInterface',
    label: 'IPv4 Addresses per Interface',
  },
  networkingIPv6AddressPerInterface: {
    key: 'networkingIPv6AddressPerInterface',
    label: 'IPv6 Addresses per Interface',
  },
  networkingIPv6Support: {
    key: 'networkingIPv6Support',
    label: 'IPv6 Support',
  },
  networkingENASupport: { key: 'networkingENASupport', label: 'ENA Support' },
  networkingEFASupport: { key: 'networkingEFASupport', label: 'EFA Support' },
  networkingEncryptionInTransitSupport: {
    key: 'networkingEncryptionInTransitSupport',
    label: 'Encryption in Transit Support',
  },
  networkingENASRDSupport: {
    key: 'networkingENASRDSupport',
    label: 'ENA SRD Support',
  },
}

export const EC2_ACCELERATORS = { key: 'accelerators', label: 'Accelerators' }

export const EC2_ACCELERATORS_LABELS = {
  hasGPU: { key: 'hasGPU', label: 'GPU' },
  hasInferenceAccelerator: {
    key: 'hasInferenceAccelerator',
    label: 'Inference Accelerator',
  },
  hasFPGA: { key: 'hasFPGA', label: 'FPGA' },
}

export const RDS_EBS = { key: 'ebs', label: 'EBS (Elastic Block Store)' }

export const RDS_EBS_LABELS = {
  ebsOptimized: { key: 'ebsOptimized', label: 'EBS Optimized Support' },
  ebsEncryption: { key: 'ebsEncryption', label: 'EBS Encryption Support' },
  ebsDedicatedThroughput: {
    key: 'ebsDedicatedThroughput',
    label: 'EBS Dedicated Throughput (Mbps)',
  },
  ebsOptimizedBaselineBandwidthInMbps: {
    key: 'ebsOptimizedBaselineBandwidthInMbps',
    label: 'Baseline Bandwidth (Mbps)',
  },
  ebsOptimizedBaselineThroughputInMbps: {
    key: 'ebsOptimizedBaselineThroughputInMbps',
    label: 'Baseline Throughput (Mbps)',
  },
  ebsOptimizedBaselineIOPS: {
    key: 'ebsOptimizedBaselineIOPS',
    label: 'Baseline IOPS',
  },
  ebsOptimizedMaxIOPS: { key: 'ebsOptimizedMaxIOPS', label: 'Max IOPS' },
  ebsOptimizedMaxBandwidthInMbps: {
    key: 'ebsOptimizedMaxBandwidthInMbps',
    label: 'Max Bandwidth (Mbps)',
  },
  ebsOptimizedMaxThroughputInMbps: {
    key: 'ebsOptimizedMaxThroughputInMbps',
    label: 'Max Throughput (Mbps)',
  },
  ebsNVMe: { key: 'ebsNVMe', label: 'NVMe Support' },
}

export const RDS_NETWORKING = { key: 'networking', label: 'Networking' }

export const RDS_NETWORKING_LABELS = {
  networkingPerformance: {
    key: 'networkingPerformance',
    label: 'Networking Performance',
  },
  networkingEnhancedSupport: {
    key: 'networkingEnhancedSupport',
    label: 'Enhanced Networking Support',
  },
  networkingMaxInterfaces: {
    key: 'networkingMaxInterfaces',
    label: 'Max Network Interfaces',
  },
  networkingMaxCards: { key: 'networkingMaxCards', label: 'Max Network Cards' },
  networkingIPv4AddressPerInterface: {
    key: 'networkingIPv4AddressPerInterface',
    label: 'IPv4 Addresses per Interface',
  },
  networkingIPv6AddressPerInterface: {
    key: 'networkingIPv6AddressPerInterface',
    label: 'IPv6 Addresses per Interface',
  },
  networkingIPv6Support: {
    key: 'networkingIPv6Support',
    label: 'IPv6 Support',
  },
  networkingENASupport: { key: 'networkingENASupport', label: 'ENA Support' },
  networkingEFASupport: { key: 'networkingEFASupport', label: 'EFA Support' },
  networkingEncryptionInTransitSupport: {
    key: 'networkingEncryptionInTransitSupport',
    label: 'Encryption in Transit Support',
  },
  networkingENASRDSupport: {
    key: 'networkingENASRDSupport',
    label: 'ENA SRD Support',
  },
}

export const RDS_INSTANCE_STORAGE = {
  key: 'instanceStorage',
  label: 'Instance Storage',
}

export const RDS_INSTANCE_STORAGE_LABELS = {
  storageSupport: { key: 'storageSupport', label: 'Storage Support' },
  storageSize: { key: 'storageSize', label: 'Storage Size' },
  nvmeSupport: { key: 'nvmeSupport', label: 'NVMe Support' },
  encryptionSupport: { key: 'encryptionSupport', label: 'Encryption Support' },
}

export const GCP_COMPUTE = { key: 'compute', label: 'Compute' }

export const GCP_COMPUTE_LABELS = {
  processor: { key: 'processor', label: 'Processor Type' },
  processorIsSharedCPU: { key: 'processorIsSharedCPU', label: 'Shared CPU' },
  sustainedDiscounts: {
    key: 'sustainedDiscounts',
    label: 'Sustained Discounts (SUDs)',
  },
}

export const COMPUTE_STORAGE = { key: 'storage', label: 'Storage' }

export const COMPUTE_STORAGE_LABELS = {
  maximumPersistentDisks: {
    key: 'maximumPersistentDisks',
    label: 'Maximum Persistent Disks',
  },
  maximumPersistentDisksSizeGB: {
    key: 'maximumPersistentDisksSizeGB',
    label: 'Maximum Persistent Disks Size (GB)',
  },
  localSSD: { key: 'localSSD', label: 'Local SSD' },
  diskInterfaceType: { key: 'diskInterfaceType', label: 'Disk Interface Type' },
  extremePDs: { key: 'extremePDs', label: 'Extreme Persistent Disks' },
  hyperdiskExtreme: { key: 'hyperdiskExtreme', label: 'Hyperdisk Extreme' },
  hyperdiskThroughput: {
    key: 'hyperdiskThroughput',
    label: 'Hyperdisk Throughput',
  },
}

export const COMPUTE_NETWORKING = { key: 'networking', label: 'Networking' }

export const COMPUTE_NETWORKING_LABELS = {
  networkInterfaces: { key: 'networkInterfaces', label: 'Network Interfaces' },
}

export const COMPUTE_VIRTUALIZATION_PERFORMANCE = {
  key: 'virtualizationAndPerformance',
  label: 'Virtualization & Performance',
}

export const COMPUTE_VIRTUALIZATION_PERFORMANCE_LABELS = {
  nestedVirtualization: {
    key: 'nestedVirtualization',
    label: 'Nested Virtualization',
  },
  soleTenancy: { key: 'soleTenancy', label: 'Sole Tenancy' },
}

// Note that this mapping is an approximation, as not all regions have exact equivalents across providers.
export const regionMappingAcrossProvider = {
  AWS: {
    // US Regions
    'us-east-1': { AWS: 'us-east-1', GCP: 'us-east1', AZURE: 'eastus' },
    'us-east-2': { AWS: 'us-east-2', GCP: 'us-east4', AZURE: 'eastus2' },
    'us-west-1': { AWS: 'us-west-1', GCP: 'us-west1', AZURE: 'westus' },
    'us-west-2': { AWS: 'us-west-2', GCP: 'us-west2', AZURE: 'westus2' },
    'us-gov-west-1': {
      AWS: 'us-gov-west-1',
      GCP: 'us-west1',
      AZURE: 'usgovvirginia',
    },
    'us-gov-east-1': {
      AWS: 'us-gov-east-1',
      GCP: 'us-east1',
      AZURE: 'usgovvirginia',
    },

    // European Regions
    'eu-west-1': { AWS: 'eu-west-1', GCP: 'europe-west1', AZURE: 'westeurope' },
    'eu-west-2': { AWS: 'eu-west-2', GCP: 'europe-west2', AZURE: 'uksouth' },
    'eu-west-3': {
      AWS: 'eu-west-3',
      GCP: 'europe-west3',
      AZURE: 'francecentral',
    },
    'eu-north-1': {
      AWS: 'eu-north-1',
      GCP: 'europe-north1',
      AZURE: 'northeurope',
    },
    'eu-south-1': {
      AWS: 'eu-south-1',
      GCP: 'europe-west4',
      AZURE: 'italynorth',
    },
    'eu-central-1': {
      AWS: 'eu-central-1',
      GCP: 'europe-west3',
      AZURE: 'germanywestcentral',
    },

    // Asia Pacific Regions
    'ap-south-1': {
      AWS: 'ap-south-1',
      GCP: 'asia-south1',
      AZURE: 'centralindia',
    },
    'ap-northeast-1': {
      AWS: 'ap-northeast-1',
      GCP: 'asia-northeast1',
      AZURE: 'japaneast',
    },
    'ap-northeast-2': {
      AWS: 'ap-northeast-2',
      GCP: 'asia-northeast3',
      AZURE: 'koreacentral',
    },
    'ap-southeast-1': {
      AWS: 'ap-southeast-1',
      GCP: 'asia-southeast1',
      AZURE: 'southeastasia',
    },
    'ap-southeast-2': {
      AWS: 'ap-southeast-2',
      GCP: 'asia-southeast2',
      AZURE: 'australiaeast',
    },
    'ap-east-1': { AWS: 'ap-east-1', GCP: 'asia-east1', AZURE: 'eastasia' },
    'ap-northeast-3': {
      AWS: 'ap-northeast-3',
      GCP: 'asia-northeast2',
      AZURE: 'japanwest',
    },

    // South America Regions
    'sa-east-1': {
      AWS: 'sa-east-1',
      GCP: 'southamerica-east1',
      AZURE: 'brazilsouth',
    },

    // Middle East Regions
    'me-south-1': { AWS: 'me-south-1', GCP: 'me-west1', AZURE: 'uaecentral' },
    'me-central-1': {
      AWS: 'me-central-1',
      GCP: 'me-central2',
      AZURE: 'qatarcentral',
    },

    // Africa Regions
    'af-south-1': {
      AWS: 'af-south-1',
      GCP: 'africa-south1',
      AZURE: 'southafricanorth',
    },
  },
  GCP: {
    // US Regions
    'us-east1': { AWS: 'us-east-1', GCP: 'us-east1', AZURE: 'eastus' },
    'us-east4': { AWS: 'us-east-2', GCP: 'us-east4', AZURE: 'eastus2' },
    'us-west1': { AWS: 'us-west-1', GCP: 'us-west1', AZURE: 'westus' },
    'us-west2': { AWS: 'us-west-2', GCP: 'us-west2', AZURE: 'westus2' },

    // European Regions
    'europe-west1': {
      AWS: 'eu-west-1',
      GCP: 'europe-west1',
      AZURE: 'westeurope',
    },
    'europe-west2': { AWS: 'eu-west-2', GCP: 'europe-west2', AZURE: 'uksouth' },
    'europe-west3': {
      AWS: 'eu-west-3',
      GCP: 'europe-west3',
      AZURE: 'francecentral',
    },
    'europe-north1': {
      AWS: 'eu-north-1',
      GCP: 'europe-north1',
      AZURE: 'northeurope',
    },
    'europe-west4': {
      AWS: 'eu-south-1',
      GCP: 'europe-west4',
      AZURE: 'italynorth',
    },

    // Asia Pacific Regions
    'asia-south1': {
      AWS: 'ap-south-1',
      GCP: 'asia-south1',
      AZURE: 'centralindia',
    },
    'asia-northeast1': {
      AWS: 'ap-northeast-1',
      GCP: 'asia-northeast1',
      AZURE: 'japaneast',
    },
    'asia-northeast3': {
      AWS: 'ap-northeast-2',
      GCP: 'asia-northeast3',
      AZURE: 'koreacentral',
    },
    'asia-southeast1': {
      AWS: 'ap-southeast-1',
      GCP: 'asia-southeast1',
      AZURE: 'southeastasia',
    },
    'asia-southeast2': {
      AWS: 'ap-southeast-2',
      GCP: 'asia-southeast2',
      AZURE: 'australiaeast',
    },
    'asia-east1': { AWS: 'ap-east-1', GCP: 'asia-east1', AZURE: 'eastasia' },
    'asia-northeast2': {
      AWS: 'ap-northeast-3',
      GCP: 'asia-northeast2',
      AZURE: 'japanwest',
    },

    // South America Regions
    'southamerica-east1': {
      AWS: 'sa-east-1',
      GCP: 'southamerica-east1',
      AZURE: 'brazilsouth',
    },

    // Middle East Regions
    'me-west1': { AWS: 'me-south-1', GCP: 'me-west1', AZURE: 'uaecentral' },
    'me-central2': {
      AWS: 'me-central-1',
      GCP: 'me-central2',
      AZURE: 'qatarcentral',
    },

    // Africa Regions
    'africa-south1': {
      AWS: 'af-south-1',
      GCP: 'africa-south1',
      AZURE: 'southafricanorth',
    },
  },
  AZURE: {
    // US Regions
    eastus: { AWS: 'us-east-1', GCP: 'us-east1', AZURE: 'eastus' },
    eastus2: { AWS: 'us-east-2', GCP: 'us-east4', AZURE: 'eastus2' },
    westus: { AWS: 'us-west-1', GCP: 'us-west1', AZURE: 'westus' },
    westus2: { AWS: 'us-west-2', GCP: 'us-west2', AZURE: 'westus2' },
    usgovvirginia: {
      AWS: 'us-gov-east-1',
      GCP: 'us-east1',
      AZURE: 'usgovvirginia',
    },

    // European Regions
    westeurope: { AWS: 'eu-west-1', GCP: 'europe-west1', AZURE: 'westeurope' },
    uksouth: { AWS: 'eu-west-2', GCP: 'europe-west2', AZURE: 'uksouth' },
    francecentral: {
      AWS: 'eu-west-3',
      GCP: 'europe-west3',
      AZURE: 'francecentral',
    },
    northeurope: {
      AWS: 'eu-north-1',
      GCP: 'europe-north1',
      AZURE: 'northeurope',
    },
    italynorth: { AWS: 'eu-south-1', GCP: 'europe-west4', AZURE: 'italynorth' },
    germanywestcentral: {
      AWS: 'eu-central-1',
      GCP: 'europe-west3',
      AZURE: 'germanywestcentral',
    },
    swedencentral: {
      AWS: 'eu-north-1',
      GCP: 'europe-north1',
      AZURE: 'swedencentral',
    },

    // Asia Pacific Regions
    centralindia: {
      AWS: 'ap-south-1',
      GCP: 'asia-south1',
      AZURE: 'centralindia',
    },
    southindia: {
      AWS: 'ap-south-1',
      GCP: 'asia-south1',
      AZURE: 'southindia',
    },
    japaneast: {
      AWS: 'ap-northeast-1',
      GCP: 'asia-northeast1',
      AZURE: 'japaneast',
    },
    koreacentral: {
      AWS: 'ap-northeast-2',
      GCP: 'asia-northeast3',
      AZURE: 'koreacentral',
    },
    southeastasia: {
      AWS: 'ap-southeast-1',
      GCP: 'asia-southeast1',
      AZURE: 'southeastasia',
    },
    australiaeast: {
      AWS: 'ap-southeast-2',
      GCP: 'asia-southeast2',
      AZURE: 'australiaeast',
    },
    eastasia: { AWS: 'ap-east-1', GCP: 'asia-east1', AZURE: 'eastasia' },
    japanwest: {
      AWS: 'ap-northeast-3',
      GCP: 'asia-northeast2',
      AZURE: 'japanwest',
    },

    // South America Regions
    brazilsouth: {
      AWS: 'sa-east-1',
      GCP: 'southamerica-east1',
      AZURE: 'brazilsouth',
    },

    // Middle East Regions
    uaecentral: { AWS: 'me-south-1', GCP: 'me-west1', AZURE: 'uaecentral' },
    qatarcentral: {
      AWS: 'me-central-1',
      GCP: 'me-central2',
      AZURE: 'qatarcentral',
    },

    // Africa Regions
    southafricanorth: {
      AWS: 'af-south-1',
      GCP: 'africa-south1',
      AZURE: 'southafricanorth',
    },
  },
}

export const AwsRdsDatabaseEngine = {
  AURORA_MYSQL: {
    name: 'Aurora MySQL',
    databaseEngine: 'Aurora MySQL',
    databaseEdition: '',
    licenseModel: 'No license required',
  },
  AURORA_POSTGRESQL: {
    name: 'Aurora PostgreSQL',
    databaseEngine: 'Aurora PostgreSQL',
    databaseEdition: '',
    licenseModel: 'No license required',
  },
  DB2_ADVANCED_BYOL: {
    name: 'Db2 / Advanced / Bring your own license',
    databaseEngine: 'Db2',
    databaseEdition: 'Advanced',
    licenseModel: 'Bring your own license',
  },
  DB2_ADVANCED_MARKETPLACE: {
    name: 'Db2 / Advanced / Marketplace',
    databaseEngine: 'Db2',
    databaseEdition: 'Advanced',
    licenseModel: 'Marketplace',
  },
  DB2_STANDARD_BYOL: {
    name: 'Db2 / Standard / Bring your own license',
    databaseEngine: 'Db2',
    databaseEdition: 'Standard',
    licenseModel: 'Bring your own license',
  },
  DB2_STANDARD_MARKETPLACE: {
    name: 'Db2 / Standard / Marketplace',
    databaseEngine: 'Db2',
    databaseEdition: 'Standard',
    licenseModel: 'Marketplace',
  },
  MARIADB: {
    name: 'MariaDB',
    databaseEngine: 'MariaDB',
    databaseEdition: '',
    licenseModel: 'No license required',
  },
  MYSQL: {
    name: 'MySQL',
    databaseEngine: 'MySQL',
    databaseEdition: '',
    licenseModel: 'No license required',
  },
  ORACLE_ENTERPRISE_BYOL: {
    name: 'Oracle / Enterprise / Bring your own license',
    databaseEngine: 'Oracle',
    databaseEdition: 'Enterprise',
    licenseModel: 'Bring your own license',
  },
  ORACLE_STANDARD_BYOL: {
    name: 'Oracle / Standard / Bring your own license',
    databaseEngine: 'Oracle',
    databaseEdition: 'Standard',
    licenseModel: 'Bring your own license',
  },
  ORACLE_STANDARD_TWO_BYOL: {
    name: 'Oracle / Standard Two / Bring your own license',
    databaseEngine: 'Oracle',
    databaseEdition: 'Standard Two',
    licenseModel: 'Bring your own license',
  },
  ORACLE_STANDARD_TWO_LICENSE_INCLUDED: {
    name: 'Oracle / Standard Two',
    databaseEngine: 'Oracle',
    databaseEdition: 'Standard Two',
    licenseModel: 'License included',
  },
  POSTGRESQL: {
    name: 'PostgreSQL',
    databaseEngine: 'PostgreSQL',
    databaseEdition: '',
    licenseModel: 'No license required',
  },
  SQL_SERVER_ENTERPRISE_LICENSE_INCLUDED: {
    name: 'SQL Server / Enterprise',
    databaseEngine: 'SQL Server',
    databaseEdition: 'Enterprise',
    licenseModel: 'License included',
  },
  SQL_SERVER_EXPRESS_LICENSE_INCLUDED: {
    name: 'SQL Server / Express',
    databaseEngine: 'SQL Server',
    databaseEdition: 'Express',
    licenseModel: 'License included',
  },
  SQL_SERVER_STANDARD_LICENSE_INCLUDED: {
    name: 'SQL Server / Standard',
    databaseEngine: 'SQL Server',
    databaseEdition: 'Standard',
    licenseModel: 'License included',
  },
  SQL_SERVER_WEB_LICENSE_INCLUDED: {
    name: 'SQL Server / Web',
    databaseEngine: 'SQL Server',
    databaseEdition: 'Web',
    licenseModel: 'License included',
  },
} as const

export const AwsRdsDeploymentOption = {
  SINGLE_AZ: {
    name: 'Single-AZ',
    value: 'Single-AZ',
  },
  MULTI_AZ: {
    name: 'Multi-AZ',
    value: 'Multi-AZ',
  },
} as const

export const regionMapping = {
  AWS: {
    US: [
      { name: 'GovCloud (US-East)', code: 'us-gov-east-1' },
      { name: 'GovCloud (US-West)', code: 'us-gov-west-1' },
      { name: 'US East (Ohio)', code: 'us-east-2' },
      { name: 'US East (Virginia)', code: 'us-east-1' },
      { name: 'US West (N. California)', code: 'us-west-1' },
      { name: 'US West (Oregon)', code: 'us-west-2' },
    ],
    Canada: [
      { name: 'Canada (Central)', code: 'ca-central-1' },
      { name: 'Canada West (Calgary)', code: 'ca-west-1' },
    ],
    Europe: [
      { name: 'Europe (Ireland)', code: 'eu-west-1' },
      { name: 'Europe (London)', code: 'eu-west-2' },
      { name: 'Europe (Frankfurt)', code: 'eu-central-1' },
      { name: 'Europe (Milan)', code: 'eu-south-1' },
      { name: 'Europe (Paris)', code: 'eu-west-3' },
      { name: 'Europe (Spain)', code: 'eu-south-2' },
      { name: 'Europe (Stockholm)', code: 'eu-north-1' },
      { name: 'Europe (Zurich)', code: 'eu-central-2' },
    ],
    Africa: [{ name: 'Africa (Cape Town)', code: 'af-south-1' }],
    SouthAmerica: [{ name: 'South America (São Paulo)', code: 'sa-east-1' }],
    AsiaPacific: [
      { name: 'Asia Pacific (Hong Kong)', code: 'ap-east-1' },
      { name: 'Asia Pacific (Hyderabad)', code: 'ap-south-2' },
      { name: 'Asia Pacific (Jakarta)', code: 'ap-southeast-3' },
      { name: 'Asia Pacific (Malaysia)', code: 'ap-southeast-5' },
      { name: 'Asia Pacific (Melbourne)', code: 'ap-southeast-4' },
      { name: 'Asia Pacific (Mumbai)', code: 'ap-south-1' },
      { name: 'Asia Pacific (Osaka)', code: 'ap-northeast-3' },
      { name: 'Asia Pacific (Seoul)', code: 'ap-northeast-2' },
      { name: 'Asia Pacific (Singapore)', code: 'ap-southeast-1' },
      { name: 'Asia Pacific (Sydney)', code: 'ap-southeast-2' },
      { name: 'Asia Pacific (Tokyo)', code: 'ap-northeast-1' },
    ],
    MiddleEast: [
      { name: 'Israel (Tel Aviv)', code: 'il-central-1' },
      { name: 'Middle East (Bahrain)', code: 'me-south-1' },
      { name: 'Middle East (UAE)', code: 'me-central-1' },
    ],
  },
  AZURE: {
    US: [
      { name: 'Central US (Iowa)', code: 'centralus' },
      { name: 'East US (Virginia)', code: 'eastus' },
      { name: 'East US 2 (Virginia)', code: 'eastus2' },
      { name: 'North Central US (Illinois)', code: 'northcentralus' },
      { name: 'South Central US (Texas)', code: 'southcentralus' },
      { name: 'US Gov Arizona', code: 'usgovarizona' },
      { name: 'US Gov Texas', code: 'usgovtexas' },
      { name: 'US Gov Virginia', code: 'usgovvirginia' },
      { name: 'West Central US (Wyoming)', code: 'westcentralus' },
      { name: 'West US (California)', code: 'westus' },
      { name: 'West US 2 (Washington)', code: 'westus2' },
      { name: 'West US 3 (Phoenix)', code: 'westus3' },
    ],
    Mexico: [
      { name: 'Mexico Central (Querétaro State)', code: 'mexicocentral' },
    ],
    Canada: [
      { name: 'Canada Central (Toronto)', code: 'canadacentral' },
      { name: 'Canada East (Quebec)', code: 'canadaeast' },
    ],
    Europe: [
      { name: 'France Central (Paris)', code: 'francecentral' },
      { name: 'France South (Marseille)', code: 'francesouth' },
      { name: 'Germany North (Berlin)', code: 'germanynorth' },
      { name: 'Germany West Central (Frankfurt)', code: 'germanywestcentral' },
      { name: 'Italy North (Milan)', code: 'italynorth' },
      { name: 'North Europe (Ireland)', code: 'northeurope' },
      { name: 'Norway East (Norway)', code: 'norwayeast' },
      { name: 'Norway West (Norway)', code: 'norwaywest' },
      { name: 'Poland Central (Warsaw)', code: 'polandcentral' },
      { name: 'Spain Central (Madrid)', code: 'spaincentral' },
      { name: 'Sweden Central (Gavle)', code: 'swedencentral' },
      { name: 'Switzerland North (Zurich)', code: 'switzerlandnorth' },
      { name: 'Switzerland West (Geneva)', code: 'switzerlandwest' },
      { name: 'UK South (London)', code: 'uksouth' },
      { name: 'UK West (Cardiff)', code: 'ukwest' },
      { name: 'West Europe (Netherlands)', code: 'westeurope' },
    ],
    AsiaPacific: [
      { name: 'Australia Central (Canberra)', code: 'australiacentral' },
      { name: 'Australia Central2 (Canberra)', code: 'australiacentral2' },
      { name: 'Australia East (New South Wales)', code: 'australiaeast' },
      { name: 'Australia Southeast (Victoria)', code: 'australiasoutheast' },
      { name: 'Central India (Pune)', code: 'centralindia' },
      { name: 'East Asia (Hong Kong)', code: 'eastasia' },
      { name: 'Japan East (Tokyo, Saitama)', code: 'japaneast' },
      { name: 'Japan West (Osaka)', code: 'japanwest' },
      { name: 'Jio India West (Jamnagar)', code: 'jioindiawest' },
      { name: 'Korea Central (Seoul)', code: 'koreacentral' },
      { name: 'Korea South (Busan)', code: 'koreasouth' },
      { name: 'South India (Chennai)', code: 'southindia' },
      { name: 'Southeast Asia (Singapore)', code: 'southeastasia' },
      { name: 'West India (Mumbai)', code: 'westindia' },
    ],
    MiddleEast: [
      { name: 'Israel Central (Modiin area)', code: 'israelcentral' },
      { name: 'Qatar Central (Doha)', code: 'qatarcentral' },
      { name: 'UAE Central (Abu Dhabi)', code: 'uaecentral' },
      { name: 'UAE North (Dubai)', code: 'uaenorth' },
    ],
    Africa: [
      { name: 'South Africa North (Johannesburg)', code: 'southafricanorth' },
      { name: 'South Africa West (Cape Town)', code: 'southafricawest' },
    ],
    SouthAmerica: [
      { name: 'Brazil South (Sao Paulo State)', code: 'brazilsouth' },
      { name: 'Brazil Southeast (Rio)', code: 'brazilsoutheast' },
    ],
  },
  GCP: {
    US: [
      { name: 'California (Los Angeles)', code: 'us-west2' },
      { name: 'Iowa (Council Bluffs)', code: 'us-central1' },
      { name: 'Nevada (Las Vegas)', code: 'us-west4' },
      { name: 'Ohio (Columbus)', code: 'us-east5' },
      { name: 'Oregon (The Dalles)', code: 'us-west1' },
      { name: 'South Carolina (Moncks Corner)', code: 'us-east1' },
      { name: 'Texas (Dallas)', code: 'us-south1' },
      { name: 'Utah (Salt Lake City)', code: 'us-west3' },
      { name: 'Virginia (Ashburn)', code: 'us-east4' },
    ],
    NorthAmerica: [
      { name: 'Mexico (Querétaro)', code: 'northamerica-south1' },
      { name: 'Ontario (Toronto)', code: 'northamerica-northeast2' },
      { name: 'Québec (Montréal)', code: 'northamerica-northeast1' },
    ],
    Europe: [
      { name: 'Belgium (St. Ghislain)', code: 'europe-west1' },
      { name: 'England (London)', code: 'europe-west2' },
      { name: 'Finland (Hamina)', code: 'europe-north1' },
      { name: 'France (Paris)', code: 'europe-west9' },
      { name: 'Germany (Berlin)', code: 'europe-west10' },
      { name: 'Germany (Frankfurt)', code: 'europe-west3' },
      { name: 'Italy (Turin)', code: 'europe-west12' },
      { name: 'Italy (Milan)', code: 'europe-west8' },
      { name: 'Netherlands (Eemshaven)', code: 'europe-west4' },
      { name: 'Poland (Warsaw)', code: 'europe-central2' },
      { name: 'Spain (Madrid)', code: 'europe-southwest1' },
      { name: 'Switzerland (Zurich)', code: 'europe-west6' },
    ],
    AsiaPacific: [
      { name: 'Australia (Sydney)', code: 'australia-southeast1' },
      { name: 'Australia (Melbourne)', code: 'australia-southeast2' },
      { name: 'Hong Kong (Hong Kong)', code: 'asia-east2' },
      { name: 'India (Mumbai)', code: 'asia-south1' },
      { name: 'India (Delhi)', code: 'asia-south2' },
      { name: 'Indonesia (Jakarta)', code: 'asia-southeast2' },
      { name: 'Japan (Tokyo)', code: 'asia-northeast1' },
      { name: 'Japan (Osaka)', code: 'asia-northeast2' },
      { name: 'Singapore (Jurong West)', code: 'asia-southeast1' },
      { name: 'South Korea (Seoul)', code: 'asia-northeast3' },
      { name: 'Taiwan (Changhua County)', code: 'asia-east1' },
    ],
    MiddleEast: [
      { name: 'Israel (Tel Aviv)', code: 'me-west1' },
      { name: 'Qatar (Doha)', code: 'me-central1' },
      { name: 'Saudi Arabia (Dammam)', code: 'me-central2' },
    ],
    Africa: [{ name: 'South Africa (Johannesburg)', code: 'africa-south1' }],
    SouthAmerica: [
      { name: 'Brazil (Osasco, São Paulo)', code: 'southamerica-east1' },
      { name: 'Chile (Santiago)', code: 'southamerica-west1' },
    ],
  },
}
