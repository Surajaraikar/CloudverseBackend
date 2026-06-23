import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { EventSubscription } from '@aws-sdk/client-rds'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsEventSubscriptionTransform(
  eventSubscription: EventSubscription,
): ResourceDataInterface {
  const {
    CustSubscriptionId,
    Status,
    SubscriptionCreationTime,
    EventSubscriptionArn,
  } = eventSubscription
  return {
    cloudId: EventSubscriptionArn,
    name:
      (eventSubscription as any)?.TagList?.find((i) => i.Key === 'Name')
        ?.Value || CustSubscriptionId,
    variant: eventSubscription,
    resourceCreatedTime: new Date(SubscriptionCreationTime),
    resourceState:
      (Status &&
        ResourceStateMapper.RDS_EVENT_SUBSCRIPTION.AWS[
          Status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: (eventSubscription as any)?.regionId,
  }
}
