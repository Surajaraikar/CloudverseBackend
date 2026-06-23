import { ApplicationDescription } from '@aws-sdk/client-elastic-beanstalk'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsElastiBeanstalkAppTransform(
  application: ApplicationDescription,
): ResourceDataInterface {
  const { ApplicationArn, ApplicationName, DateCreated } = application
  return {
    cloudId: ApplicationArn,
    name: ApplicationName,
    variant: application,
    resourceCreatedTime: new Date(DateCreated),
    regionId: extractVariant('REGION', application),
  }
}

const extractVariant = (field: string, variant: any) => {
  switch (field) {
    case 'REGION': {
      return variant?.regionId
    }
  }
}
