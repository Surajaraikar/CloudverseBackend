import { ApplicationVersionDescription } from '@aws-sdk/client-elastic-beanstalk'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
export default function AwsElastiBeanstalkVersionTransform(
  version: ApplicationVersionDescription,
): ResourceDataInterface {
  const { ApplicationVersionArn, ApplicationName, DateCreated, Status } =
    version
  return {
    cloudId: ApplicationVersionArn,
    name: ApplicationName,
    variant: version,
    resourceState:
      ResourceStateMapper.ELASTIC_BEANSTALK_VERSION.AWS[
        Status.toLocaleUpperCase()
      ],
    resourceCreatedTime: new Date(DateCreated),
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
