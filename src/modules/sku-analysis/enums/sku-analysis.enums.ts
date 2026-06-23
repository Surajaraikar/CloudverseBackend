import { registerEnumType } from '@nestjs/graphql'

export enum SkuServiceType {
  EC2 = 'EC2',
  RDS = 'RDS',
  VM = 'VM',
  COMPUTE = 'COMPUTE',
}

export enum SkuRegionField {
  InstanceType = 'instanceType',
  InstanceFamily = 'instanceFamily',
  VCPUs = 'vCPUs',
  Memory = 'memory',
  Region = 'region',
  CpuArchitecture = 'cpuArchitecture',
  InstancePrice = 'instancePrice',
}

export enum SkuVmRecommendationType {
  Generic = 'Generic',
  Disk = 'Disk',
  Network = 'Network',
  GPU = 'GPU',
}

export enum SkuPaymentType {
  OnDemand = 'OnDemand',
  // AWS
  Spot = 'Spot',
  SavingsInstance1yrPartialUpfront = 'SavingsInstance1yrPartialUpfront',
  Reserved3yrStandardPartialUpfront = 'Reserved3yrStandardPartialUpfront',
  SavingsInstance1yrAllUpfront = 'SavingsInstance1yrAllUpfront',
  SavingsInstance1yrNoUpfront = 'SavingsInstance1yrNoUpfront',
  Reserved1yrStandardNoUpfront = 'Reserved1yrStandardNoUpfront',
  SavingsInstance3yrPartialUpfront = 'SavingsInstance3yrPartialUpfront',
  Reserved1yrStandardPartialUpfront = 'Reserved1yrStandardPartialUpfront',
  Reserved3yrConvertibleAllUpfront = 'Reserved3yrConvertibleAllUpfront',
  SavingsCompute3yrAllUpfront = 'SavingsCompute3yrAllUpfront',
  SavingsInstance3yrAllUpfront = 'SavingsInstance3yrAllUpfront',
  SavingsCompute1yrAllUpfront = 'SavingsCompute1yrAllUpfront',
  SavingsCompute1yrPartialUpfront = 'SavingsCompute1yrPartialUpfront',
  SavingsCompute3yrNoUpfront = 'SavingsCompute3yrNoUpfront',
  Reserved1yrConvertibleAllUpfront = 'Reserved1yrConvertibleAllUpfront',
  Reserved3yrConvertibleNoUpfront = 'Reserved3yrConvertibleNoUpfront',
  Reserved3yrStandardAllUpfront = 'Reserved3yrStandardAllUpfront',
  Reserved1yrStandardAllUpfront = 'Reserved1yrStandardAllUpfront',
  SavingsCompute3yrPartialUpfront = 'SavingsCompute3yrPartialUpfront',
  SavingsCompute1yrNoUpfront = 'SavingsCompute1yrNoUpfront',
  Reserved3yrStandardNoUpfront = 'Reserved3yrStandardNoUpfront',
  Reserved1yrConvertiblePartialUpfront = 'Reserved1yrConvertiblePartialUpfront',
  Reserved1yrConvertibleNoUpfront = 'Reserved1yrConvertibleNoUpfront',
  Reserved3yrConvertiblePartialUpfront = 'Reserved3yrConvertiblePartialUpfront',
  SavingsInstance3yrNoUpfront = 'SavingsInstance3yrNoUpfront',
  // GCP
  SustainedDiscounts100 = 'SustainedDiscounts100',
  SustainedDiscounts75 = 'SustainedDiscounts75',
  SustainedDiscounts50 = 'SustainedDiscounts50',
  Commit1Yr = 'Commit1Yr',
  Commit3Yr = 'Commit3Yr',
  // AZURE
  Payasyougo = 'payasyougo',
  Reserved1y = 'reserved1y',
  Reserved3y = 'reserved3y',
  Savingsplan1y = 'savingsplan1y',
  Savingsplan3y = 'savingsplan3y',
}

export enum SkuTimeOption {
  HOUR = 'HOUR',
  DAY = 'DAY',
  MONTH = 'MONTH',
  YEAR = 'YEAR',
}

export enum SkuTenancy {
  Shared = 'Shared',
  Dedicated = 'Dedicated',
}

export enum SkuTier {
  Standard = 'Standard',
  Low = 'Low',
  Spot = 'Spot',
}

export enum VmTierStatus {
  OBSOLETE = 'Basic (obsolete)',
  RECOMMENDED = 'Standard (recommended)',
  UNKNOWN = 'Unknown tier',
}

export enum SkuOperatingSystem {
  LINUX = 'LINUX',
  LINUX_SQL_ENT = 'LINUX_SQL_ENT',
  LINUX_SQL_STD = 'LINUX_SQL_STD',
  LINUX_SQL_WEB = 'LINUX_SQL_WEB',
  MACOS = 'MACOS',
  RHEL = 'RHEL',
  RHEL_SQL_ENT = 'RHEL_SQL_ENT',
  RHEL_SQL_STD = 'RHEL_SQL_STD',
  RHEL_SQL_WEB = 'RHEL_SQL_WEB',
  RED_HAT_ENTERPRISE_LINUX_WITH_HA = 'RED_HAT_ENTERPRISE_LINUX_WITH_HA',
  RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_ENT = 'RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_ENT',
  RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_STD = 'RED_HAT_ENTERPRISE_LINUX_WITH_HA_SQL_STD',
  SUSE = 'SUSE',
  UBUNTU_PRO = 'UBUNTU_PRO',
  WINDOWS = 'WINDOWS',
  WINDOWS_BYOL = 'WINDOWS_BYOL',
  WINDOWS_SQL_ENT = 'WINDOWS_SQL_ENT',
  WINDOWS_SQL_STD = 'WINDOWS_SQL_STD',
  WINDOWS_SQL_WEB = 'WINDOWS_SQL_WEB',
  SLES_SAP = 'SLES_SAP',
  WINDOWS_SQL_SERVER_ENT = 'WINDOWS_SQL_SERVER_ENT',
  WINDOWS_SQL_SERVER_WEB = 'WINDOWS_SQL_SERVER_WEB',
  RHEL_WITH_HA_SAP = 'RHEL_WITH_HA_SAP',
  SLES = 'SLES',
  WINDOWS_SQL_SERVER_STD = 'WINDOWS_SQL_SERVER_STD',
  RHEL_ELS = 'RHEL_ELS',
}

export enum SkuDatabaseEngine {
  AURORA_MYSQL = 'AURORA_MYSQL',
  AURORA_POSTGRESQL = 'AURORA_POSTGRESQL',
  DB2_ADVANCED_BYOL = 'DB2_ADVANCED_BYOL',
  DB2_ADVANCED_MARKETPLACE = 'DB2_ADVANCED_MARKETPLACE',
  DB2_STANDARD_BYOL = 'DB2_STANDARD_BYOL',
  DB2_STANDARD_MARKETPLACE = 'DB2_STANDARD_MARKETPLACE',
  MARIADB = 'MARIADB',
  MYSQL = 'MYSQL',
  ORACLE_ENTERPRISE_BYOL = 'ORACLE_ENTERPRISE_BYOL',
  ORACLE_STANDARD_BYOL = 'ORACLE_STANDARD_BYOL',
  ORACLE_STANDARD_TWO_BYOL = 'ORACLE_STANDARD_TWO_BYOL',
  ORACLE_STANDARD_TWO_LICENSE_INCLUDED = 'ORACLE_STANDARD_TWO_LICENSE_INCLUDED',
  POSTGRESQL = 'POSTGRESQL',
  SQL_SERVER_ENTERPRISE_LICENSE_INCLUDED = 'SQL_SERVER_ENTERPRISE_LICENSE_INCLUDED',
  SQL_SERVER_EXPRESS_LICENSE_INCLUDED = 'SQL_SERVER_EXPRESS_LICENSE_INCLUDED',
  SQL_SERVER_STANDARD_LICENSE_INCLUDED = 'SQL_SERVER_STANDARD_LICENSE_INCLUDED',
  SQL_SERVER_WEB_LICENSE_INCLUDED = 'SQL_SERVER_WEB_LICENSE_INCLUDED',
}

export enum SkuDeploymentOption {
  SINGLE_AZ = 'SINGLE_AZ',
  MULTI_AZ = 'MULTI_AZ',
}

export enum SkuPreInstalledSoftware {
  SQL_Ent = 'SQL Ent',
  SQL_Web = 'SQL Web',
  SQL_Std = 'SQL Std',
}

registerEnumType(SkuServiceType, {
  name: 'SkuServiceType',
  description: 'SKU Service Type',
})

registerEnumType(SkuVmRecommendationType, {
  name: 'SkuVmRecommendationType',
  description: 'SKU VM Recommendation Type',
})

registerEnumType(SkuPaymentType, {
  name: 'SkuPaymentType',
  description: 'SKU Payment Type',
})

registerEnumType(SkuTimeOption, {
  name: 'SkuTimeOption',
  description: 'SKU Time Option',
})

registerEnumType(SkuTenancy, {
  name: 'SkuTenancy',
  description: 'SKU Tenancy',
})

registerEnumType(SkuTier, {
  name: 'SkuTier',
  description: 'SKU Tier',
})

registerEnumType(SkuOperatingSystem, {
  name: 'SkuOperatingSystem',
  description: 'SKU Operating System',
})

registerEnumType(SkuPreInstalledSoftware, {
  name: 'SkuPreInstalledSoftware',
  description: 'SKU PreInstalled Software',
})

registerEnumType(SkuDatabaseEngine, {
  name: 'SkuDatabaseEngine',
  description: 'SKU Database Engine (RDS)',
})

registerEnumType(SkuDeploymentOption, {
  name: 'SkuDeploymentOption',
  description: 'SKU Deployment Option (RDS)',
})
