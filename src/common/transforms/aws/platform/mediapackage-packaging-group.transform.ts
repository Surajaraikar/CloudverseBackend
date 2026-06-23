import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsElementalMediaPackagePackagingGroupInterface } from '@modules/cloud-resources/platform/elemental-mediapackage-packaging-group/aws/aws.service'

export default function AwsMediaPackagePackagingGroupTransform(
  packagingGroup: AwsElementalMediaPackagePackagingGroupInterface,
): ResourceDataInterface {
  const { CreatedAt, Id, Arn, Tags } = packagingGroup
  const regionId = ArnUtils.parse(Arn)?.region
  const name = Tags['Name'] || Id

  return {
    cloudId: Id,
    name,
    regionId,
    variant: packagingGroup,
    resourceCreatedTime: new Date(CreatedAt),
  }
}
