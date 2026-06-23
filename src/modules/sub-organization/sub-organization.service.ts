import { PrismaService } from '@modules/prisma/prisma.service'
import { Prisma } from '@prisma/client'
import { Injectable } from '@nestjs/common'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { Logger } from '@nestjs/common'
import moment from 'moment'
import {
  DiscoveryResponseInterface,
  ScheduleJobStatusEnum,
} from '@modules/integrations/dto/sync-response.dto'
import { ScheduleEventTypeEnum } from '@modules/queue/dto/queue-response-message.interface'
import { QueueService } from '@modules/queue/queue.service'

@Injectable()
export class SubOrganizationService {
  logger: Logger

  constructor(
    private readonly prisma: PrismaService,
    private readonly queueService: QueueService,
    private readonly costDailyService: CostDailyService,
  ) {
    this.logger = new Logger(SubOrganizationService.name)
  }

  async syncTag(id: number, integrationIds: number[]): Promise<void> {
    this.logger.log(`Syncing tags for sub-organization: ${id}`)

    const accountTagMappings = await this.prisma.accountTagMapping.findMany({
      where: {
        intergration: {
          id: {
            in: integrationIds,
          },
          isDeleted: false,
          status: 'ACTIVE',
        },
      },
      select: {
        tagId: true,
        integrationId: true,
        id: true,
      },
    })

    this.logger.log(
      `Found ${accountTagMappings.length} account tags for sub-organization: ${id}`,
    )

    const tagMappings = await this.prisma.tagMapping.findMany({
      where: {
        resourceData: {
          isDeleted: false,
          jobInfo: {
            isDeleted: false,
            integration: {
              isDeleted: false,
              status: 'ACTIVE',
              id: { in: integrationIds },
            },
          },
        },
      },
      select: {
        tagId: true,
        resourceDataId: true,
        id: true,
      },
    })

    this.logger.log(
      `Found ${tagMappings.length} resource tags for sub-organization: ${id}`,
    )

    const tagIds = [
      ...tagMappings.map((tagMapping) => tagMapping.tagId),
      ...accountTagMappings.map((accountTagMapping) => accountTagMapping.tagId),
    ]

    const tags = await this.prisma.tag.findMany({
      where: { id: { in: tagIds }, isDeleted: false },
      include: { tagMapping: true, accountTagMapping: true },
    })

    await this.prisma.tag.createMany({
      data: tags.map((tag) => ({
        orgId: id,
        type: tag.type,
        key: tag.key,
        value: tag.value,
      })),
      skipDuplicates: true,
    })
  }

  async aggregateSubOrgCreditDiscount(
    subOrgId: number,
    integrationIds: number[],
  ) {
    try {
      const parentCreditDiscountIntegrations = await this.prisma
        .connectSlaveDB()
        .creditDiscountByIntegration.groupBy({
          _sum: { amountInUsd: true },
          by: ['date', 'provider', 'name', 'type'],
          where: {
            integration: {
              id: { in: integrationIds },
              isDeleted: false,
            },
          },
        })

      this.logger.log(
        `Found ${
          parentCreditDiscountIntegrations.length
        } credit discount for sub org: ${subOrgId}, integration ids: ${integrationIds.join(
          ', ',
        )}`,
      )

      const parentCreditDiscountObj = {}

      for (const item of parentCreditDiscountIntegrations) {
        const { provider, name, type } = item
        const key = `${item.date}-${item.provider}-${item.name}-${item.type}`

        parentCreditDiscountObj[key] = {
          date: moment.utc(item.date).toDate(),
          orgId: subOrgId,
          amountInUsd: item._sum.amountInUsd,
          name,
          provider,
          type,
        }
      }

      const existingCreditDiscounts = await this.prisma.creditDiscount.findMany(
        {
          where: {
            orgId: subOrgId,
          },
        },
      )

      const existingCreditDiscountObj = {}

      for (const item of existingCreditDiscounts) {
        const key = `${item.date}-${item.provider}-${item.name}-${item.type}`
        existingCreditDiscountObj[key] = item.id
      }

      const idsToDelete = []
      const updatePromises = []

      for (const key in existingCreditDiscountObj) {
        if (parentCreditDiscountObj[key]) {
          // If exists in parent data, update it in sub org
          updatePromises.push(
            this.prisma.creditDiscount.update({
              where: { id: existingCreditDiscountObj[key] },
              data: parentCreditDiscountObj[key],
            }),
          )
          delete parentCreditDiscountObj[key]
        } else {
          // If not exists in parent data, mark to be deleted in sub org
          idsToDelete.push(existingCreditDiscountObj[key])
        }
      }

      await Promise.all(updatePromises)

      // Delete records which not exists in parent data
      if (idsToDelete.length) {
        await this.prisma.creditDiscountConfig.deleteMany({
          where: { creditDiscountId: { in: idsToDelete } },
        })
        await this.prisma.creditDiscount.deleteMany({
          where: { id: { in: idsToDelete } },
        })
      }

      // Insert new records
      const newRecords = Object.values(parentCreditDiscountObj)

      if (newRecords?.length) {
        await this.prisma.creditDiscount.createMany({
          data: newRecords as Prisma.CreditDiscountCreateManyInput[],
          skipDuplicates: true,
        })
      }

      this.logger.log({
        describe: `Aggregate credit discount for sub org ${subOrgId} completed`,
        recordsUpdated: existingCreditDiscounts.length - idsToDelete.length,
        recordsDeleted: idsToDelete.length,
        recordsInserted: newRecords.length,
      })
    } catch (error) {
      this.logger.error(
        `Error when aggregate credit discount for sub org ${subOrgId}, ${error}`,
      )
    }
  }

  async sync(
    schedulerJobId?: string,
    jobResponseQueue?: string,
  ): Promise<void> {
    const syncResponse: DiscoveryResponseInterface = {
      status: ScheduleJobStatusEnum.COMPLETED,
      schedulerJobId,
      eventType: ScheduleEventTypeEnum.TRIGGER_JOB_SUB_ORG,
    }

    if (schedulerJobId) {
      await this.queueService.publish(
        `${jobResponseQueue}-exchange`,
        jobResponseQueue,
        syncResponse,
      )
    }

    const query = Prisma.sql`
      SELECT
        id
      FROM
        platform_iam."Organization" o
      WHERE
        o."parentOrgId" IS NOT NULL
    `

    const subOrganizations = await this.prisma.connectSlaveDB().$queryRaw<
      {
        id: number
      }[]
    >(query)

    for (const subOrganization of subOrganizations) {
      const { id } = subOrganization

      const integrationIds = (
        await this.prisma.connectSlaveDB().subOrgAccountMapping.findMany({
          where: {
            orgId: id,
            integration: {
              isDeleted: false,
              status: 'ACTIVE',
            },
          },
        })
      ).map((rec) => rec.integrationId)

      this.logger.log(`Start syncing cost daily for sub-organization: ${id}`)
      await this.costDailyService.calculateAverageCostByTenant(id)
      this.logger.log(`Sync cost daily for sub-organization: ${id} done`)
      await this.syncTag(id, integrationIds)
      this.logger.log(`Sync data for sub-organization ${id} completed`)
    }
  }
}
