import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import DoApplicationTransform from '@common/transforms/do/application.transform'
import { DoApplicationService } from './do/do.service'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApplicationService {
  private logger = new Logger(ApplicationService.name)
  constructor(private readonly doApplicationService: DoApplicationService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const applications = await this.doApplicationService.fetchAll(
          integration,
        )

        return applications.map((application) => ({
          ...DoApplicationTransform(application),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
