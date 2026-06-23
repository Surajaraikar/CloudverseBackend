import { Injectable, Logger } from '@nestjs/common'
import moment from 'moment'
import { PrismaService } from '../prisma/prisma.service'
import _ from 'lodash'

@Injectable()
export class SnapshotRecommendationService {
  private readonly logger = new Logger(SnapshotRecommendationService.name)
  constructor(private readonly prisma: PrismaService) {}

  public async snapshotRecommendation(date: Date, intergrationId?: number) {
    const activeIntegrations = await this.prisma.integration.findMany({
      where: {
        isDeleted: false,
        id: intergrationId ? intergrationId : undefined,
      },
      select: {
        id: true,
      },
    })

    const integrationIds = activeIntegrations?.map((i) => i.id)

    this.syncSnapshotRecommendation(integrationIds).catch((error) =>
      this.logger.error(error),
    )
  }

  private async syncSnapshotRecommendation(integrationIds: number[]) {
    let recommendations
    let skip = 0
    const take = 1000
    do {
      recommendations = await this.prisma.recommendation.findMany({
        where: {
          jobInfo: {
            integrationId: {
              in: integrationIds ? integrationIds : undefined,
            },
            isDeleted: false,
          },
        },
        skip,
        take,
      })

      for (const item of recommendations) {
        const { id, ...props } = item
        const snapshotDate = moment.utc().startOf('day').toDate()
        const data: any = _.omitBy(props, _.isNil)

        await this.prisma.snapshotRecommendation.upsert({
          where: {
            date_recommendationId: {
              date: snapshotDate,
              recommendationId: item.id,
            },
          },
          create: {
            recommendationId: id,
            date: snapshotDate,
            ...data,
          },
          update: data,
        })
      }
      skip += take
    } while (recommendations?.length)
  }
}
