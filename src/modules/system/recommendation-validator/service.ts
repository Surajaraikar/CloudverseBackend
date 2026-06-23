import { PrismaService } from '../../prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'

@Injectable()
export class RecommendationValidator {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clickhouseService: ClickHouseService,
  ) {}
  private logger = new Logger(RecommendationValidator.name)

  private static readonly CLICKHOUSE_DB = 'analytics'
  private static readonly CLICKHOUSE_QUERY_TIMEOUT_SECONDS = 60
  private static readonly CLICKHOUSE_IN_CLAUSE_BATCH_SIZE = 500

  async generateMany(orgId: number) {
    try {
      await this.deleteRecommendationBasedOnResourceExistence(orgId)
      await this.deleteOldRecommendationsBasedOnUpdatedAt(orgId)
    } catch (error) {
      this.logger.error(`Error processing validators for org ${orgId}:`, error)
      throw error
    }
  }

  async deleteRecommendationBasedOnResourceExistence(orgId: number) {
    try {
      const recommendations = await this.prisma.recommendation.findMany({
        where: {
          isDeleted: false,
          jobInfo: {
            integration: {
              orgId: orgId,
            },
          },
        },
        select: {
          id: true,
          recommendationCloudId: true,
        },
      })

      if (recommendations.length === 0) {
        return
      }

      const inventoryTableName = `${Number(orgId)}_inventory`
      const inventoryExists = await this.clickhouseTableExists(
        RecommendationValidator.CLICKHOUSE_DB,
        inventoryTableName,
      )

      if (!inventoryExists) {
        this.logger.warn(
          `Skip resource existence validation for org ${orgId}: ClickHouse table analytics.${inventoryTableName} not found.`,
        )
        return
      }

      const normalizedCloudIds = [
        ...new Set(
          recommendations
            .map((recommendation) =>
              recommendation.recommendationCloudId?.trim().toLowerCase(),
            )
            .filter((cloudId): cloudId is string => Boolean(cloudId)),
        ),
      ]

      const existingCloudIds = await this.fetchExistingCloudIdsFromInventory(
        orgId,
        normalizedCloudIds,
      )

      const recommendationIdsToDelete = recommendations
        .filter((recommendation) => {
          const normalizedCloudId = recommendation.recommendationCloudId
            ?.trim()
            .toLowerCase()
          if (!normalizedCloudId) {
            return true
          }
          return !existingCloudIds.has(normalizedCloudId)
        })
        .map((recommendation) => recommendation.id)

      if (recommendationIdsToDelete.length > 0) {
        await this.prisma.recommendation.updateMany({
          where: {
            id: { in: recommendationIdsToDelete },
          },
          data: {
            isDeleted: true,
            reason:
              'recommendation was marked invalid for non-existence of resource',
          },
        })
      }
    } catch (error) {
      this.logger.error(
        `Error in resource existence validation for org ${orgId}:`,
        error,
      )
      throw error
    }
  }

  private async clickhouseTableExists(
    database: string,
    table: string,
  ): Promise<boolean> {
    const query = `
         SELECT 1 AS exists
         FROM system.tables
         WHERE database = '${this.escapeClickhouseLiteral(database)}'
           AND name = '${this.escapeClickhouseLiteral(table)}'
         LIMIT 1
       `
    const rows = (await this.clickhouseService.query(query, undefined, {
      max_execution_time:
        RecommendationValidator.CLICKHOUSE_QUERY_TIMEOUT_SECONDS,
    })) as Array<{ exists: number }>
    return rows.length > 0
  }

  private async fetchExistingCloudIdsFromInventory(
    orgId: number,
    normalizedCloudIds: string[],
  ): Promise<Set<string>> {
    if (normalizedCloudIds.length === 0) {
      return new Set<string>()
    }

    const inventoryTable = `analytics.${Number(orgId)}_inventory`
    const existingCloudIds = new Set<string>()

    for (
      let startIndex = 0;
      startIndex < normalizedCloudIds.length;
      startIndex += RecommendationValidator.CLICKHOUSE_IN_CLAUSE_BATCH_SIZE
    ) {
      const batch = normalizedCloudIds.slice(
        startIndex,
        startIndex + RecommendationValidator.CLICKHOUSE_IN_CLAUSE_BATCH_SIZE,
      )

      const inClause = batch
        .map((cloudId) => `'${this.escapeClickhouseLiteral(cloudId)}'`)
        .join(', ')

      const query = `
             SELECT lower(cloudId) AS cloudId
             FROM ${inventoryTable}
             WHERE lower(cloudId) IN (${inClause})
           `

      const rows = (await this.clickhouseService.query(query, undefined, {
        max_execution_time:
          RecommendationValidator.CLICKHOUSE_QUERY_TIMEOUT_SECONDS,
      })) as Array<{ cloudId: string }>

      rows.forEach((row) => existingCloudIds.add(row.cloudId))
    }

    return existingCloudIds
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  async deleteOldRecommendationsBasedOnUpdatedAt(orgId: number) {
    try {
      const RECOMMENDATION_AGE_LIMIT_DAYS = 15

      const cutoffDate = new Date()
      cutoffDate.setDate(cutoffDate.getDate() - RECOMMENDATION_AGE_LIMIT_DAYS)

      const oldRecommendationsToDelete =
        await this.prisma.recommendation.findMany({
          where: {
            isDeleted: false,
            jobInfo: {
              integration: {
                orgId: orgId,
              },
            },
            updatedAt: {
              lte: cutoffDate,
            },
          },
          select: {
            id: true,
          },
        })

      if (oldRecommendationsToDelete.length > 0) {
        const recommendationIds = oldRecommendationsToDelete.map(
          (rec) => rec.id,
        )

        await this.prisma.recommendation.updateMany({
          where: {
            id: { in: recommendationIds },
          },
          data: {
            isDeleted: true,
            reason:
              'recommendation was marked invalid for passing the recommendation age',
          },
        })
      }
    } catch (error) {
      this.logger.error(
        `Error in old recommendations cleanup for org ${orgId}:`,
        error,
      )
      throw error
    }
  }
}
