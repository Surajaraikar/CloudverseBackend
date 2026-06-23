import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { PrismaService } from '../../../prisma/prisma.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import AssetUtils from '@utils/asset.utils'
import { CloudProvider } from '@prisma/client'

@Injectable()
export class EgressService implements CloudResourceInterface {
  private logger = new Logger(EgressService.name)
  constructor(private readonly prisma: PrismaService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    if (provider == CloudProvider.AWS) {
      const cloudId = AssetUtils.getCloudId(
        ResourceTypeEnum.EGRESS,
        integration,
      )
      const asset = {
        name: ResourceTypeEnum.EGRESS,
        cloudId: cloudId,
        jobInfoId: jobInfoId,
        variant: {},
      }
      this.logger.log({
        describe: '_EgressService',
        asset,
        provider,
        integrationId: integration.id,
      })
      return [asset]
    }

    return []
  }
}
