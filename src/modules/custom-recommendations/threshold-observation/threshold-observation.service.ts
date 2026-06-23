import { Integration } from '@prisma/client'
import { Injectable, BadRequestException, Logger } from '@nestjs/common'

import { JobOutput } from '@common/dtos/job.ouput'
import { JobSyncBase } from '@modules/base/job-sync.base'
import { JobInfoService } from '@modules/job-info/job-info.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { ThresholdObservationResourceMetricsFactory } from '../factories/threshold-observation-resource-metrics.factory'
import { SyncThresholdObservationOptions } from '../base/base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class ThresholdObservationService extends JobSyncBase {
  protected logger: Logger = new Logger(ThresholdObservationService.name)
  constructor(
    protected readonly prisma: PrismaService,
    protected readonly jobInfoService: JobInfoService,
    protected readonly factory: ThresholdObservationResourceMetricsFactory,
  ) {
    super(prisma, jobInfoService, factory, [
      ResourceCategoryEnum.THRESHOLD_OBSERVATION,
    ])
  }

  async syncByIntegrationId(
    orgId: number,
    integrationId: number,
    options?: SyncThresholdObservationOptions,
    resourceTypeName?: ResourceTypeEnum,
  ): Promise<JobOutput> {
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: integrationId,
        orgId,
        ...VALID_INTEGRATION_WHERE,
      },
    })
    if (!integration) {
      throw new BadRequestException(
        `Sync by IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )
    }

    this.logger.log({
      describe: 'ThresholdObservationService-syncByIntegrationId',
      options,
      resourceTypeName,
    })

    this.syncAll(integration, options, resourceTypeName)
      .then(() => {
        this.logger.log(
          `✔️  SyncAll successfully - Threshold Observation by integration ID ${integration.id}`,
        )
      })
      .catch((e) =>
        this.logger.error(
          `🐞 SyncAll failed - Org ${orgId} - Integration ${integration.id}`,
          e,
        ),
      )

    return {
      message: 'Job submitted',
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResources: any[],
    resourceTypeName: string,
    ...args: any[]
  ): Promise<any> {}
}
