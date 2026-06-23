import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { OrganizationTagConditionNameEnum } from '@common/enums/organization-tag-condition-name.enum'
import { SnapshotDateTimeUtils } from './utils/snapshot-date-time.utils'

@Injectable()
export class SnapshotOrganizationTagConditionService {
  constructor(private readonly prisma: PrismaService) {}

  public async snapshotAll(): Promise<{
    success: string
    extra: {
      count: number
      total: number
    }
  }> {
    try {
      this.logger.log(`🐞 [START] Snapshotting all organization tag conditions`)
      // ? 1. Find all current organization tag conditions
      const orgTagConditions =
        await this.prisma.organizationTagCondition.findMany({
          where: {
            name: OrganizationTagConditionNameEnum.PRODUCTION_TAG,
          },
          select: {
            id: true,
            orgId: true,
            name: true,
            condition: true,
            Tag: {
              select: {
                id: true,
              },
            },
          },
        })
      // ? 2. Check then delete if any snapshot_organizaion_tag_condition records on `today`
      await this.prisma.snapshotOrganizationTagCondition.deleteMany({
        where: {
          date: SnapshotDateTimeUtils.snapshotDate,
        },
      })
      // ? 3. Prepare snapshot creation data from tag mappings
      for (const orgTagCondition of orgTagConditions) {
        try {
          await this.prisma.snapshotOrganizationTagCondition.create({
            data: {
              orgId: orgTagCondition.orgId,
              name: orgTagCondition.name,
              condition: orgTagCondition.condition,
              date: SnapshotDateTimeUtils.snapshotDate,
              Tag: {
                connect: orgTagCondition.Tag,
              },
            },
          })
        } catch (error) {
          this.logger.error(
            `[Org. ${orgTagCondition.orgId}] ${error.message}`,
            error.stack,
          )
        }
      }

      const count = await this.prisma.snapshotOrganizationTagCondition.count({
        where: {
          date: SnapshotDateTimeUtils.snapshotDate,
        },
      })

      this.logger.log(
        `🐞 [END] Snapshotted all organization tag conditions: ${count} mappings`,
      )
      const success: string =
        count == orgTagConditions?.length
          ? 'SUCCESS'
          : count < orgTagConditions?.length && count > 0
          ? 'PARTIAL'
          : 'FAILED'
      return {
        success,
        extra: {
          count,
          total: orgTagConditions?.length,
        },
      }
    } catch (error) {
      this.logger.error(
        `[ERROR] Snapshot all organization tag conditions: ${error.message}`,
        error.stack,
      )
    }
  }
  // Logger
  private logger = new Logger(this.constructor.name)
}
