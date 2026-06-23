import { Injectable, Logger } from '@nestjs/common'
import { CostTagInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { Integration } from '../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { Prisma } from '@prisma/client'
import { DatabricksCostTagService } from './databricks/databricks.service'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import DatabricksCostTagTransform from '../../../common/transforms/databricks/cost-tag.transform'
import { TagType } from '../../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'

@Injectable()
export class CostTagService {
  private logger = new Logger(CostTagService.name)
  constructor(
    readonly prisma: PrismaService,
    private readonly databricksCostTagService: DatabricksCostTagService,
  ) {}
  async fetchAll(
    integration: Integration,
  ): Promise<Prisma.DatabricksCostAndUsageCreateManyInput[]> {
    try {
      const { provider } = integration
      switch (provider) {
        case CloudProvider.DATABRICKS: {
          const rawData = await this.databricksCostTagService.fetchAll(
            integration,
          )
          return DatabricksCostTagTransform(integration.id, rawData)
        }
        default:
          this.logger.warn(
            `Service cost is not supported for provider ${provider}`,
          )
          return []
      }
    } catch (e) {
      this.logger.warn(
        `Failed to fetch cost billing data for integration id ${integration.id}`,
      )
    }
  }

  async syncToDb(
    integration: Integration,
    costData: Prisma.DatabricksCostAndUsageCreateManyInput[],
  ) {
    const { id: integrationId } = integration

    const isSyncHistorical = integration?.isSyncHistorical
    const transactions = []

    if (isSyncHistorical) {
      transactions.push(
        this.prisma.databricksCostAndUsage.deleteMany({
          where: {
            integrationId,
          },
        }),
      )
    } else {
      const conditions = costData.map((cost) => ({
        date: cost.date,
        integrationId,
      }))
      transactions.push(
        this.prisma.databricksCostAndUsage.deleteMany({
          where: { OR: conditions },
        }),
      )
    }

    transactions.push(
      this.prisma.databricksCostAndUsage.createMany({
        data: costData,
        skipDuplicates: true,
      }),
    )

    try {
      await this.prisma.$transaction(transactions)
    } catch (error) {
      this.logger.error(
        `Failed to sync cost service data to db for integration id ${integrationId}: ${error.message}`,
      )
      this.logger.error(error)
    }
  }

  async fetchAllAndSync(integration: Integration) {
    const costData = await this.fetchAll(integration)
    await this.syncToDb(integration, costData)
    // await this.syncTagData(integration, costData)
  }

  async syncTagData(
    integration: Integration,
    costData: Prisma.DatabricksCostAndUsageCreateManyInput[],
  ) {
    // Extract tags from cost data
    // Using map to store unique tags
    const tagsList = new Map<string, Prisma.TagCreateManyInput>()
    for (const item of costData) {
      const { tags } = item
      for (const key of Object.keys(tags)) {
        const value = tags[key]
        const mapKey = `${key}###${value}`
        if (!tagsList.has(mapKey)) {
          tagsList.set(mapKey, {
            orgId: integration.orgId,
            key,
            value,
            type: TagType.LINE_ITEM,
          })
        }
      }
    }

    const lineItemTags = Array.from(tagsList.values())
    // TODO: need to check if the tags already exist in the database
    // And tags that are not in the cost data should be deleted

    await this.prisma.tag.createMany({
      data: lineItemTags,
      skipDuplicates: true,
    })
  }
}
