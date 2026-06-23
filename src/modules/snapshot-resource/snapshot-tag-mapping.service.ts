import { Prisma } from '@prisma/client'
import moment from 'moment'
import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SnapshotDateTimeUtils } from './utils/snapshot-date-time.utils'

@Injectable()
export class SnapshotTagMappingService {
  constructor(private readonly prisma: PrismaService) {}

  public async snapshotAllTagMappings(resourceDataIds: number[] = []) {
    try {
      this.logger.log('[START] Snapshotting all tag mappings')

      if (resourceDataIds.length === 0) {
        this.logger.warn('[SKIP] No resourceDataIds provided for snapshot')
        return {
          success: 'SKIPPED',
          extra: { count: 0, total: 0 },
        }
      }

      // Step 1: Fetch tag mappings for given resourceDataIds
      const tagMappings = await this.prisma.tagMapping.findMany({
        where: { resourceDataId: { in: resourceDataIds } },
        select: {
          tagId: true,
          resourceDataId: true,
        },
      })

      if (tagMappings.length === 0) {
        this.logger.warn('[SKIP] No tag mappings found for snapshot')
        return {
          success: 'SKIPPED',
          extra: { count: 0, total: 0 },
        }
      }

      // Step 2: Delete today's snapshotTagMappings if they already exist
      const snapshotDate = SnapshotDateTimeUtils.snapshotDate
      const deletedCount = await this.prisma.snapshotTagMapping.deleteMany({
        where: {
          resourceDataId: { in: resourceDataIds },
          date: snapshotDate,
        },
      })

      if (deletedCount.count > 0) {
        this.logger.debug(
          `[DELETE] Removed ${deletedCount.count} old snapshots`,
        )
      }

      // Step 3: Prepare new snapshot records
      const snapshotData = tagMappings.map(({ tagId, resourceDataId }) => ({
        date: snapshotDate,
        tagId,
        resourceDataId,
      }))

      // Step 4: Batch insert new snapshots
      const { count } = await this.prisma.snapshotTagMapping.createMany({
        data: snapshotData,
        skipDuplicates: true,
      })

      this.logger.log(`[END] Snapshotted tag mappings: ${count} records`)

      return {
        success:
          count === snapshotData.length
            ? 'SUCCESS'
            : count > 0
            ? 'PARTIAL'
            : 'FAILED',
        extra: {
          count,
          total: snapshotData.length,
        },
      }
    } catch (error) {
      this.logger.error(
        `[ERROR] Snapshot tag mappings failed: ${error.message}`,
        error.stack,
      )
      return {
        success: 'FAILED',
        extra: { count: 0, total: 0 },
      }
    }
  }

  // Logger
  private logger = new Logger(this.constructor.name)
}
