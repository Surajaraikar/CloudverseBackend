import { EnvironmentDescription } from '@aws-sdk/client-elastic-beanstalk'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsElastiBeanstalkEnvTransform(
  env: EnvironmentDescription,
): ResourceDataInterface {
  const { EnvironmentName, EnvironmentId, DateCreated, Status } = env
  return {
    cloudId: EnvironmentId,
    name: EnvironmentName,
    variant: env,
    resourceState:
      ResourceStateMapper.ELASTIC_BEANSTALK_ENV.AWS[Status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(DateCreated),
    regionId: extractVariant('REGION', env),
  }
}

const extractVariant = (field: string, variant: any) => {
  switch (field) {
    case 'REGION': {
      return variant?.regionId
    }
  }
}
