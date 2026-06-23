import { Injectable, Logger } from '@nestjs/common'
import { Integration, JobInfo } from '@prisma/client'
import { AdvisorManagementClient } from '@azure/arm-advisor'
import { PrismaService } from '../../prisma/prisma.service'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { AzureUtils } from '@utils'
import {
  AzureRecommendationCategory,
  AzureRecommendationTypeGuid,
} from '@common/constants/recommenders.constant'
import { Recommendation } from '@generated/prisma-nestjs-graphql/recommendation/recommendation.model'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { AzureRecommendationInterface } from '@common/interfaces/azure/azure-recommendation.interface'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

@Injectable()
export class AzureAdvisorBase {
  private logger = new Logger(AzureAdvisorBase.name)

  constructor(
    private prisma: PrismaService,
    private readonly securityService: SecurityService,
    private category?: AzureRecommendationCategory,
    private recommendationTypeGuid?: AzureRecommendationTypeGuid,
  ) {}

  async fetchAll(
    integration: Partial<Integration>,
  ): Promise<AzureRecommendationInterface[]> {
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

    const listRecommendations = await (
      await advisorClient.recommendations
        .list({
          filter: `Category eq '${this.category}' and RecommendationTypeGuid eq '${this.recommendationTypeGuid}'`,
        })
        .byPage()
        .next()
    ).value

    const listDismissedRecommendations = await (
      await advisorClient.suppressions.list().byPage().next()
    ).value

    // Use set to easily determine if a recommendation is dismissed
    const settDismissedRecommendationIds = new Set(
      listDismissedRecommendations.map((r) => {
        // TODO: Optimize this
        const id = r.id
        const splitArr = id.split('/')
        return splitArr.slice(0, -2).join('/').toLowerCase()
      }),
    )

    return listRecommendations.map((item) => {
      const cloudState = settDismissedRecommendationIds.has(
        item.id.toLowerCase(),
      )
        ? CloudRecommendationState.DISMISSED
        : CloudRecommendationState.ACTIVE

      return {
        ...item,
        cloudState,
      }
    })
  }

  async getRecommendationIdResourceDataMap(
    integration: Partial<Integration>,
    resourceDataCloudIds: string[],
  ): Promise<any> {
    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
          },
          cloudId: {
            mode: 'insensitive',
            in: resourceDataCloudIds,
          },
          isDeleted: false,
        },
        select: {
          cloudId: true,
          id: true,
          regionId: true,
        },
      })
    const resourceDataMap = {}
    resourceData.forEach((rd) => {
      resourceDataMap[rd.cloudId.toLowerCase()] = {
        id: rd.id,
        regionId: rd.regionId,
      }
    })
    return resourceDataMap
  }

  async dismissRecommendation(
    integration: Partial<Integration>,
    recommendation: Recommendation & { jobInfo: JobInfo },
  ): Promise<void> {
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

    const { recommendationCloudId, variant } = recommendation
    const recommendationId = AzureUtils.getIdFromPath(recommendationCloudId)
    const resourceId = variant?.resourceMetadata?.resourceId

    await advisorClient.suppressions.create(
      resourceId,
      recommendationId,
      'Dismissed',
      {
        ttl: '', // set to empty string to dismiss forever
      },
    )
  }
}
