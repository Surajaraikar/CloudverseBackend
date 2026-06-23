import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsCeLBTargetGroupService } from './aws/aws.service'
import AwsCeLoadBalancerTargetGroupTransform from '@common/transforms/aws/ce-load-balancer-target-group.transform'

@Injectable()
export class LoadBalancersTargetGroupService {
  private logger = new Logger(LoadBalancersTargetGroupService.name)
  constructor(private awsCeLBTargetGroupService: AwsCeLBTargetGroupService) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsTargetGroup = await this.awsCeLBTargetGroupService.fetchAll(
          integration,
        )

        const awsTransformTargetGroups = awsTargetGroup?.cloudData?.map(
          (targetGroup) => ({
            ...AwsCeLoadBalancerTargetGroupTransform(targetGroup),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformTargetGroups,
          regions: awsTargetGroup.regions,
          syncStatus: awsTargetGroup.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
