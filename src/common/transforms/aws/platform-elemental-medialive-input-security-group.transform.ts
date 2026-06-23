import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaLiveInputSecurityGroupInterface } from '@modules/cloud-resources/platform/elemental-medialive-input-security-group/aws/aws.elemental-medialive-input-security-group.service'

export default function AwsPlatformElementalMediaLiveInputSecurityGroupTransform(
  inputSecurityGroup: AwsPlatformElementalMediaLiveInputSecurityGroupInterface,
): ResourceDataInterface {
  const { Arn, Id, State } = inputSecurityGroup
  const regionId = ArnUtils.parse(Arn)?.region

  return {
    cloudId: Id,
    name: Id,
    variant: inputSecurityGroup,
    regionId,
    resourceState: State
      ? ResourceStateMapper.ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP.AWS[
          State.toUpperCase()
        ]
      : ResourceDataState.UNKNOWN,
  }
}
