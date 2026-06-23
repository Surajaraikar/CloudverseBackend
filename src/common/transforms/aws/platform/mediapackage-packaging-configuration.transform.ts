import { PackagingConfiguration } from '@aws-sdk/client-mediapackage-vod'
import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsMediapackagePackagingConfigurationTransform(
  configuration: PackagingConfiguration,
): ResourceDataInterface {
  const { CreatedAt, Id, Arn, Tags } = configuration
  const regionId = ArnUtils.parse(Arn)?.region
  let name = Id
  Object.keys(Tags).forEach((i) => {
    if (i === 'Name') {
      name = Tags[i]
    }
  })

  return {
    cloudId: Id,
    name,
    variant: configuration,
    resourceCreatedTime: new Date(CreatedAt),
    regionId,
  }
}
