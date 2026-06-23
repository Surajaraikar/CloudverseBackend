import { AwsRegionsEnum } from '../common/enums/aws-regions.enum'
import { ResourceTypeEnum } from '../common/enums/resource-types.enum'
import { ReportGranularityType } from '@prisma/client'

const OPERATING_SYSTEM_MAPPING = {
  RunInstances: 'Linux/UNIX',
  'RunInstances:00g0': 'Red Hat BYOL Linux',
  'RunInstances:0010': 'Red Hat Enterprise Linux',
  'RunInstances:1010': 'Red Hat Enterprise Linux with HA',
  'RunInstances:1014':
    'Red Hat Enterprise Linux with SQL Server Standard and HA',
  'RunInstances:1110':
    'Red Hat Enterprise Linux with SQL Server Enterprise and HA',
  'RunInstances:0014': 'Red Hat Enterprise Linux with SQL Server Standard',
  'RunInstances:0210': 'Red Hat Enterprise Linux with SQL Server Web',
  'RunInstances:0110': 'Red Hat Enterprise Linux with SQL Server Enterprise',
  'RunInstances:0100': 'SQL Server Enterprise',
  'RunInstances:0004': 'SQL Server Standard',
  'RunInstances:0200': 'SQL Server Web',
  'RunInstances:000g': 'SUSE Linux',
  'RunInstances:0g00': 'Ubuntu Pro',
  'RunInstances:0002': 'Windows',
  'RunInstances:0800': 'Windows BYOL',
  'RunInstances:0102': 'Windows with SQL Server Enterprise *',
  'RunInstances:0006': 'Windows with SQL Server Standard *',
  'RunInstances:0202': 'Windows with SQL Server Web *',
}

const ARN_AWS_SERVICE = {
  [ResourceTypeEnum.AWS_API_GATEWAY_API_KEY]: 'apigateway',
  [ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME]: 'apigateway',
  [ResourceTypeEnum.AWS_API_GATEWAY_REST_API]: 'apigateway',
  [ResourceTypeEnum.AWS_API_GATEWAY_STAGE]: 'apigateway',
  [ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN]: 'apigateway',
}

const ARN_AWS_RESOURCE = {
  [ResourceTypeEnum.AWS_API_GATEWAY_API_KEY]: 'apikeys',
  [ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME]: 'domainnames',
  [ResourceTypeEnum.AWS_API_GATEWAY_REST_API]: 'restapis',
  [ResourceTypeEnum.AWS_API_GATEWAY_STAGE]: 'stages',
  [ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN]: 'usageplans',
}

const TENANCY_MAPPING = {
  Shared: 'default',
  Dedicated: 'dedicated',
  Host: 'host',
}
namespace AwsUtils {
  // ! Be carefully when use this function! There are many AWS resources' ARN only in the format with one ':'  character.
  // ! For example: AWS MediaTailor::PlaybackConfiguration ARN
  export const parseArnToCloudIdentity = (roleArn: string): string => {
    const temp = roleArn.split('::')[1]
    return temp.split(':')[0]
  }

  export const getRegionFromAZ = (zone: string): AwsRegionsEnum => {
    return !zone
      ? AwsRegionsEnum.VIRGINIA
      : (zone.slice(0, -1) as AwsRegionsEnum)
  }

  export const getOperatingSystem = (usageOperation: string): string => {
    return OPERATING_SYSTEM_MAPPING[usageOperation] || 'NA'
  }

  export const getTenancy = (tenancy: string): string => {
    return TENANCY_MAPPING[tenancy] || 'NA'
  }

  export const getARN = (resourceType: string, region: string, id: string) => {
    const service = ARN_AWS_SERVICE[resourceType]
    if (service) {
      if (ARN_AWS_RESOURCE[resourceType]) {
        const resource = `/${ARN_AWS_RESOURCE[resourceType]}/${id}`
        return `arn:aws:${service}:${region}::${resource}`
      }
    }

    return id
  }

  export const getARNAssumeRoleMasterReadAccountTags = (masterIdentity) => {
    return `arn:aws:iam::${masterIdentity}:role/read-account-tags`
  }

  export const convertSmallNumber = (
    rawStrNumber?: number | string,
    minThreshold = 1e-6,
  ) => {
    const rawNumber = Number(rawStrNumber ?? 0)
    return rawNumber < minThreshold ? 0 : rawNumber
  }

  export const convertGranularity = (
    granularity: ReportGranularityType,
    isAsset = false,
  ): 'DAILY' | 'MONTHLY' | '14 DAYS' => {
    switch (granularity) {
      case ReportGranularityType.DAILY:
        return granularity

      case ReportGranularityType.MONTHLY:
        if (!isAsset) return granularity

        return '14 DAYS'

      // since AWS doesn't support weekly, we will convert it to daily
      case ReportGranularityType.WEEKLY:
        return ReportGranularityType.DAILY

      default:
        throw new Error(`unsupport granularity ${granularity}`)
    }
  }
}

export default AwsUtils
