import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { Configuration } from '@aws-sdk/client-mq'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsPlatformMQConfigurationTransform(
  configuration: Configuration,
): ResourceDataInterface {
  const { Arn, Id, Name, Created } = configuration
  const regionId = ArnUtils.parse(Arn)?.region

  return {
    cloudId: Id,
    name: Name,
    variant: configuration,
    resourceCreatedTime: Created,
    regionId,
  }
}
