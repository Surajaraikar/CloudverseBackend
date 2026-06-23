import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { BrokerSummary } from '@aws-sdk/client-mq'
import { ResourceDataState } from '@prisma/client'

import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsPlatformMQBrokerTransform(
  brokerSummary: BrokerSummary,
): ResourceDataInterface {
  const { BrokerId, BrokerArn, BrokerName, BrokerState, Created } =
    brokerSummary
  const regionId = ArnUtils.parse(BrokerArn)?.region

  return {
    cloudId: BrokerId,
    name: BrokerName,
    variant: brokerSummary,
    resourceCreatedTime: Created,
    resourceState:
      (BrokerState &&
        ResourceStateMapper.MQ_BROKER.AWS[BrokerState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
