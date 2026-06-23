import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AliasListEntry } from '@aws-sdk/client-kms'

export default function AwsPlatformKmsAliasTransform(
  kmsAlias: AliasListEntry,
): ResourceDataInterface {
  const { AliasName, AliasArn, CreationDate } = kmsAlias
  const regionId = ArnUtils.parse(AliasArn)?.region

  return {
    cloudId: AliasArn,
    name: AliasName,
    variant: kmsAlias,
    resourceCreatedTime: CreationDate ? CreationDate : undefined,
    regionId,
  }
}
