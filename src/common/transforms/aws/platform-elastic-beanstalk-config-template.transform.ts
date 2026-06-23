import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ConfigurationSettingsDescription } from '@aws-sdk/client-elastic-beanstalk'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
export default function AwsElastiBeanstalkConfigTemplateTransform(
  version: ConfigurationSettingsDescription,
): ResourceDataInterface {
  const { SolutionStackName, PlatformArn, DateCreated, DeploymentStatus } =
    version
  return {
    cloudId: PlatformArn,
    name: SolutionStackName,
    variant: version,
    resourceCreatedTime: new Date(DateCreated),
    resourceState:
      ResourceStateMapper.ELASTIC_BEANSTALK_CONFIG_TEMPLATE.AWS[
        DeploymentStatus.toLocaleUpperCase()
      ],
    regionId: extractVariant('REGION', version),
  }
}

const extractVariant = (field: string, variant: any) => {
  switch (field) {
    case 'REGION': {
      return variant?.regionId
    }
  }
}
