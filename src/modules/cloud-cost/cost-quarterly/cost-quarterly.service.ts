import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudCostInterface } from '../../../common/interfaces/cloud-cost.interface'
import { CostQuarterlyInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class CostQuarterlyService
  implements CloudCostInterface<CostQuarterlyInterface>
{
  constructor(private readonly prisma: PrismaService) {}

  private logger = new Logger(CostQuarterlyService.name)

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<CostQuarterlyInterface[]> {
    const { provider } = integration
    switch (provider) {
      default:
        this.logger.warn(`Job ${jobId} not implement in ${provider}`)
        return []
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    costData: CostQuarterlyInterface[],
  ) {
    const latestQuarterlyCost = await this.prisma.costQuarterly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        startDate: 'desc',
      },
    })
    const latestDate = latestQuarterlyCost?.startDate
    if (latestDate) {
      await this.prisma.costQuarterly.deleteMany({
        where: {
          startDate: latestDate,
          jobInfoId,
        },
      })
    }
    await this.prisma.costQuarterly.createMany({ data: costData })
  }
}
