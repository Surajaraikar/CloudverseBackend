import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudCostInterface } from '../../../common/interfaces/cloud-cost.interface'
import { CostWeeklyInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { CostBase } from '../base/cost.base'
import { CostWeeklyByRegionCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-weekly-by-region/cost-weekly-by-region-create-many.input'
import { FindManyCostWeeklyByRegionArgs } from '../../../@generated/prisma-nestjs-graphql/cost-weekly-by-region/find-many-cost-weekly-by-region.args'
import { CostWeeklyByRegion } from '../../../@generated/prisma-nestjs-graphql/cost-weekly-by-region/cost-weekly-by-region.model'
import { CostSumModel } from '../base/dto/cost-sum.model'
import { CostModelsEnum } from '../../../common/enums/cost-models.enum'
import DateUtil from '../../../utils/date.util'
import { SumCostDto } from '../base/dto/sum-cost.dto'

const logger = new Logger('CostWeeklyService')
@Injectable()
export class CostWeeklyService
  extends CostBase<CostWeeklyInterface>
  implements CloudCostInterface<CostWeeklyInterface>
{
  constructor(readonly prisma: PrismaService) {
    super(prisma)
  }

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<CostWeeklyInterface[]> {
    const { provider } = integration
    switch (provider) {
      default:
        logger.warn(`Job ${jobId} not implement in ${provider}`)
        return []
    }
  }

  async findByRegion(
    orgId: number,
    dto: FindManyCostWeeklyByRegionArgs,
  ): Promise<CostWeeklyByRegion[]> {
    return await this.prisma.costWeeklyByRegion.findMany({
      ...dto,
      where: {
        ...dto.where,
        jobInfo: {
          integration: {
            orgId,
          },
        },
      },
    })
  }

  async getSumByRegion(
    orgId: number,
    sumCostDto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { dto, orderBy } = sumCostDto

    const res = await this.prismaSumCurrentMonth(
      orgId,
      dto,
      CostModelsEnum.COST_WEEKLY_BY_REGION,
      ['regionName'],
      orderBy,
    )
    return res.map((item) => ({
      amountInUsd: item._sum.amountInUsd,
      key: item.regionName,
    }))
  }

  async getSumByProvider(): Promise<CostSumModel[]> {
    throw new BadRequestException('Not implemented')
  }

  async getSumByIntegration(): Promise<CostSumModel[]> {
    throw new BadRequestException('Not implemented')
  }

  async getSumByResourceType(): Promise<CostSumModel[]> {
    throw new BadRequestException('Not implemented')
  }

  async getSumByDepartment(): Promise<CostSumModel[]> {
    throw new BadRequestException('Not implemented')
  }

  getSumByZone(): Promise<CostSumModel[]> {
    throw new BadRequestException('Method not implemented.')
  }

  getSumByResourceId(): Promise<CostSumModel[]> {
    throw new BadRequestException('Not implemented')
  }

  sumCostArray(costData: CostWeeklyInterface[], date: Date): number {
    let sum = 0
    const dateString = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
    for (const cost of costData) {
      const costDateString = `${cost.startDate.getFullYear()}-${cost.startDate.getMonth()}-${cost.startDate.getDate()}`
      if (costDateString === dateString) {
        sum += cost.amountInUsd
      }
    }
    return sum
  }

  async getSumCurrentWeek(orgId: number, jobInfoId: number): Promise<number> {
    const data = await this.prisma.costWeekly.groupBy({
      where: {
        jobInfoId: {
          equals: jobInfoId,
        },
        startDate: {
          lte: DateUtil.getCurrentWeekInfo().endDate,
          gte: DateUtil.getCurrentWeekInfo().startDate,
        },
      },
      by: ['startDate', 'jobInfoId'],
      _sum: {
        amountInUsd: true,
      },
    })
    return data?.[0]?._sum?.amountInUsd || 0
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    costData: CostWeeklyInterface[],
  ) {
    const latestWeeklyCost = await this.prisma.costWeekly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        startDate: 'desc',
      },
    })

    const latestDate = latestWeeklyCost?.startDate
    if (latestDate) {
      await this.prisma.costWeekly.deleteMany({
        where: {
          startDate: latestWeeklyCost.startDate,
          jobInfoId,
        },
      })
    }

    await this.prisma.costWeekly.createMany({
      data: costData,
      skipDuplicates: true,
    })
  }

  async syncToDbByRegion(
    orgId: number,
    jobInfoId: number,
    costData: CostWeeklyInterface[],
  ) {
    const data: CostWeeklyByRegionCreateManyInput[] =
      await this.mapCostByRegion(orgId, jobInfoId, 'startDate', costData)

    await this.prisma.costWeeklyByRegion.deleteMany({ where: { jobInfoId } })
    await this.prisma.costWeeklyByRegion.createMany({
      data,
    })
  }
}
