import { Body, Controller, Logger, Post, UseGuards } from '@nestjs/common'
import { IntegrationsService } from './integrations.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { InfoMessage } from '@common/constants/info-message.constant'
import { TaggingService } from '@modules/data-mapping/tagging/tagging.service'
import moment from 'moment'
import { SyncPerspectiveDto } from './dto/sync-perspective.dto'
import { MigrateAllIntegrationsAccessesDto } from './dto/migrate-all-integrations-accesses.dto'
import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { CloudAuthService } from '@modules/cloud-auth/cloud-auth.service'
import DateUtil from '@utils/date.util'
import { CloudProvider } from '@prisma/client'

@Controller('integrations')
export class IntegrationsController {
  private readonly logger = new Logger(IntegrationsController.name)

  constructor(
    private readonly integrationsService: IntegrationsService,
    private readonly taggingService: TaggingService,
    private readonly cloudCostService: CloudCostService,
    private readonly prismaService: PrismaService,
    private readonly cloudAuthService: CloudAuthService,
  ) {}

  @UseGuards(ExternalAuthGuard)
  @Post()
  async migrateAllIntegrationsAccesses(
    @Body() body: MigrateAllIntegrationsAccessesDto,
  ) {
    await this.integrationsService.migrateAllIntegrationsAccesses(body)
  }

  @UseGuards(ExternalAuthGuard)
  @Post('update-all-integration-jobs')
  async updateAllIntegrationJobs() {
    await this.integrationsService.updateAllIntegrationJobs()
  }

  @Post('get-accounts-by-ids')
  async getAccountByIds(@Body() body: { ids: Array<number>; select?: any }) {
    const accounts = await this.integrationsService.getAccountsByIds(
      body.ids,
      body.select,
    )
    return {
      data: accounts,
    }
  }

  @Post('daily-demo-data')
  async dailyDemoData() {
    await this.integrationsService.dailyDemoData()
    return {}
  }

  @Post('retry-error-job')
  async retryErrorJob() {
    await this.integrationsService.retryErrorJob()
    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  // Job to update allocation tag to pull cost
  @Post('update-cost-allocation-tag-status')
  handleUpdateTagStatus() {
    this.logger.debug('Start Job Update Tag Status')
    this.taggingService.scheduleUpdateTagStatus().catch((err) => {
      this.logger.error(err)
    })
  }

  @Post('check-databricks-connection')
  async checkDataBricksConnection(
    @Body() body: { orgId?: number; integrationId?: number },
  ) {
    this.logger.debug('Start Checking Databricks Account')
    await this.integrationsService
      .triggerCheckingDatabricksAccount(body.orgId, body.integrationId)
      .catch((err) => {
        this.logger.error(err)
      })
    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  @Post('sync-perspective-snapshot')
  async syncPerspectiveSnapshot(@Body() body: SyncPerspectiveDto) {
    let range
    const { orgId, from, to, isGetFromConsole } = body
    if (from && to) {
      range = {
        from: moment.utc(from).startOf('day').toDate(),
        to: moment.utc(to).endOf('day').toDate(),
      }
    } else {
      range = {
        from: moment().utc().subtract(3, 'days').startOf('day').toDate(),
        to: moment().utc().endOf('day').toDate(),
      }
    }
    const ranges = DateUtil.splitPeriodByMonth(range)

    for (const range of ranges) {
      await this.integrationsService.syncPerspectiveAndCommonServicByManualJob(
        +orgId,
        range,
        isGetFromConsole,
      )
    }
    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('trigger-auto-discovery-job')
  async manualTriggerAutoDiscovery(
    @Body('orgId') orgId: number,
    @Body('updatedBy') updatedBy: number,
    @Body('integrationId') integrationId: number,
    @Body('orgName') orgName?: string,
  ) {
    await this.integrationsService.triggerAutoDiscovery(
      orgId,
      updatedBy,
      integrationId,
      orgName,
    )

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  @Post('trigger-auto-discovery-k8s-job')
  async manualTriggerK8sDiscovery(
    @Body('integrationId') integrationId: number,
  ) {
    await this.integrationsService.discoveryK8sClusterByIntegrationId(
      integrationId,
    )

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  @Post('sync-credit-discount')
  syncCreditDiscount(
    @Body('orgId') orgId: number,
    @Body('from') from?: any,
    @Body('to') to?: any,
  ) {
    let range
    if (from && to) {
      range = {
        from: moment.utc(from).startOf('day').toDate(),
        to: moment.utc(to).startOf('day').toDate(),
      }
    } else {
      range = {
        from: moment().startOf('month').toDate(),
        to: moment().endOf('month').toDate(),
      }
    }

    this.integrationsService
      .syncCreditDiscountByManualJob(+orgId, range)
      .catch((err) => {
        this.logger.error(err)
      })

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  @Post('manual-sync-cost')
  async manualSyncCost(
    @Body('integrationIds') integrationIds: number[],
    @Body('orgId') orgId?: number,
    @Body('start') start?: Date,
    @Body('end') end?: Date,
    @Body('providers') providers?: string[],
  ) {
    try {
      let integrations: any[] = []
      const defaultStart = moment().subtract(1, 'day').startOf('day').toDate()
      const defaultEnd = moment().subtract(1, 'day').endOf('day').toDate()

      const startDate = start
        ? moment(start).startOf('day').toDate()
        : defaultStart
      const endDate = end ? moment(end).endOf('day').toDate() : defaultEnd

      if (orgId) {
        const whereClause: any = {
          orgId: orgId,
          isDeleted: false,
        }

        if (integrationIds && integrationIds.length > 0) {
          whereClause.id = {
            in: integrationIds,
          }
        }

        if (providers && providers.length > 0) {
          whereClause.provider = {
            in: providers as CloudProvider[],
          }
        }

        integrations = await this.prismaService.integration.findMany({
          where: whereClause,
        })
      }

      const truncatedPeriod = DateUtil.splitPeriodByMonth({
        from: startDate,
        to: endDate,
      })

      for (const period of truncatedPeriod) {
        for (const integration of integrations) {
          try {
            const { orgId, userId, id } = integration

            const currentIntegration = await this.cloudAuthService.checkAccess(
              orgId,
              userId,
              id,
              ScheduleJobType.PULL_COST,
            )

            await this.cloudCostService.syncAll(currentIntegration, {
              start: period.from,
              end: period.to,
            })
          } catch (error) {
            this.logger.error(
              `Error syncing cost for integration ${integration.id}: ${error.message}`,
            )
            continue
          }
        }
      }

      return {
        message: InfoMessage.SYNC_JOB_SUBMITTED,
      }
    } catch (error) {
      this.logger.error(error)
      throw error
    }
  }
}
