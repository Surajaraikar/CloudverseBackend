import { AzureUtils, Time } from '../../../utils'
import moment from 'moment'
import { ComputeManagementClient } from '@azure/arm-compute'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { MonitorClient } from '@azure/arm-monitor'
import { AdvisorManagementClient } from '@azure/arm-advisor'
import { Integration } from '@prisma/client'
import { stringify } from 'querystring'
import { AzureCredentialsInterface } from '../../../common/interfaces/azure'
import { HttpUtils } from '../../../utils'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { AzureCallbackDto } from './dto/azure-callback.dto'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  AzureRecommendationCategory,
  AzureRecommendationTypeGuid,
} from '@common/constants/recommenders.constant'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class CloudAuthAzureService {
  private logger = new Logger(CloudAuthAzureService.name)
  private readonly azureOauthURL = process.env.AZURE_API_OAUTH_URI
  constructor(
    private readonly prisma: PrismaService,
    private readonly securityService: SecurityService,
  ) {}
  protected buildFormGetToken(data: AzureCallbackDto) {
    const { code } = data
    return stringify({
      grant_type: 'authorization_code',
      code,
      client_id: process.env.AZURE_CLIENT_ID,
      client_secret: process.env.AZURE_CLIENT_SECRET,
      redirect_uri: process.env.AZURE_REDIRECT_URI,
    })
  }

  async getCredentialByCode(azureCallback: AzureCallbackDto): Promise<string> {
    try {
      const data = await HttpUtils.postJson(
        this.azureOauthURL,
        this.buildFormGetToken(azureCallback),
        {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      )
      const { access_token } = data
      return access_token
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async checkAZAccessStatus(
    integration: Integration,
    jobType?: string,
  ): Promise<boolean> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    if (!decryptedCredentials) {
      throw new BadRequestException(ErrorMessage.AZURE_CREDENTIALS_FAILED)
    }

    switch (jobType) {
      case ScheduleJobType.DISCOVERY: {
        await this.checkAZCeAccess(
          decryptedCredentials as unknown as AzureCredentialsInterface,
        )
        break
      }
      case ScheduleJobType.PULL_COST: {
        await this.checkAZBillingAccess(integration)
        break
      }
      case ScheduleJobType.RECOMMENDATION: {
        await this.checkAZRecommendationAccess(integration)
        break
      }
      case ScheduleJobType.RESOURCE_METRICS: {
        await this.checkAZMetricAccess(integration)
        break
      }
      default: {
        await this.checkAZCeAccess(
          decryptedCredentials as unknown as AzureCredentialsInterface,
        )

        await this.checkAZBillingAccess(integration)
        await this.checkAZMetricAccess(integration)
        await this.checkAZRecommendationAccess(integration)
        break
      }
    }

    return true
  }

  private async checkAZCeAccess(
    credentials: AzureCredentialsInterface, // This credentials is decrypted
  ): Promise<boolean> {
    try {
      const { tenantId, subscriptionId, clientId, clientSecret } = credentials

      const computeClient = new ComputeManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      await (
        await computeClient.virtualMachines.listAll().next()
      ).value

      return true
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  private async checkAZBillingAccess(integration: Integration) {
    try {
      integration.credentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )
      // Get access token
      const accessToken = await AzureUtils.getAccessToken(
        integration.credentials as unknown as AzureCredentialsInterface,
      ) // Credentials in this integration is decrypted
      const today = new Date()
      const fromDate = moment().subtract(1, 'day').format(DATE_FORMAT.DATE)
      // Query Azure API
      const { cloudIdentity } = integration
      const query = {
        type: 'ActualCost',
        timeframe: 'Custom',
        timePeriod: {
          from: fromDate,
          to: Time.getDateByFormat(today, DATE_FORMAT.DATE),
        },
        dataset: {
          granularity: 'Daily',
          aggregation: {
            totalCost: {
              name: 'PreTaxCost',
              function: 'Sum',
            },
          },
          grouping: [
            {
              type: 'Dimension',
              name: 'ResourceId',
            },
          ],
        },
      }

      const res = await HttpUtils.postJson(
        `https://management.azure.com/subscriptions/${cloudIdentity}/providers/Microsoft.CostManagement/query?api-version=2021-10-01`,
        query,
        {
          Authorization: `Bearer ${accessToken}`,
        },
      )
    } catch (e) {
      this.logger.error(
        `Failed to check billing access from integration: id: ${integration.id}, err: ${e}`,
      )
      // Work-around
      // Disable Exception to allow DRL to add their accounts
      // throw new BadRequestException(e)
    }
  }

  private async checkAZMetricAccess(
    integration: Integration,
  ): Promise<boolean> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )

      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const advisorClient = new MonitorClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      // Get list resource ids from the database
      const listResourceIds = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            jobInfo: {
              integrationId: integration.id,
              resourceType: {
                name: {
                  in: ResourceTypeEnum.CE_INSTANCE,
                },
              },
            },
            isDeleted: false,
          },
          select: {
            cloudId: true,
          },
        })

      if (listResourceIds.length > 0) {
        const interval = 'PT1H' // 1 hour
        const start = moment().startOf('hour')
        await advisorClient.metrics.list(listResourceIds[0].cloudId, {
          timespan: `${start.subtract(2, 'hour').toISOString()}/${moment()
            .startOf('hour')
            .toISOString()}`,
          interval,
          metricnames: AZURE_METRIC_NAMES.PERCENTAGE_CPU,
          aggregation: 'average',
        })
      }
      return true
    } catch (e) {
      this.logger.error(
        `Failed to check metric access from integration: id: ${integration.id}, err: ${e}`,
      )
      // Work-around
      // Disable Exception to allow DRL to add their accounts
      // throw new BadRequestException(e)
    }
  }

  private async checkAZRecommendationAccess(
    integration: Integration,
  ): Promise<boolean> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )

      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const advisorClient = new AdvisorManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      await advisorClient.recommendations
        .list({
          filter: `Category eq '${AzureRecommendationCategory.COST}' and RecommendationTypeGuid eq '${AzureRecommendationTypeGuid.IDLE_VM}'`,
        })
        .byPage()
        .next()

      return true
    } catch (e) {
      this.logger.error(
        `Failed to check recommendation access from integration: id: ${integration.id}, err: ${e}`,
      )
      // Work-around
      // Disable Exception to allow DRL to add their accounts
      // throw new BadRequestException(e)
    }
  }
}
