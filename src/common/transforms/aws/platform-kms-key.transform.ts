import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { KeyMetadata } from '@aws-sdk/client-kms'

export default function AwsPlatformKmsKeyTransform(
  kmsKey: KeyMetadata,
): ResourceDataInterface {
  const { KeyId, Arn, CreationDate, Enabled } = kmsKey
  const regionId = ArnUtils.parse(Arn)?.region

  return {
    cloudId: Arn,
    name: KeyId,
    variant: kmsKey,
    resourceCreatedTime: CreationDate,
    resourceState:
      ResourceStateMapper.KMS.AWS[Enabled.toString().toLocaleUpperCase()],
    regionId,
  }
}
