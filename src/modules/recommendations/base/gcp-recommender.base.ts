import { Injectable, Logger } from '@nestjs/common'
import { GcpRecommenderIds } from '@common/constants/recommenders.constant'
import { Integration } from '@prisma/client'
import { ZonesService } from '../../cloud-resources/ce/zones/zones.service'
import { google as googleapis } from 'googleapis'
import { GCP_API_SCOPES } from '@common/enums/gcp-api-scopes.enum'
import { Schema$GoogleCloudRecommenderV1Recommendation } from '@common/interfaces/gcp/googleapis/recommendations.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Recommendation } from '@generated/prisma-nestjs-graphql/recommendation/recommendation.model'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

const recommender = googleapis.recommender('v1')

@Injectable()
export class GcpRecommenderBase {
  private logger = new Logger(GcpRecommenderBase.name)
  constructor(
    private prisma: PrismaService,
    private securityService: SecurityService,
    private zone?: ZonesService,
    private recommenderId?: GcpRecommenderIds,
  ) {}

  private static buildProjectRecommenderParent(
    project: string,
    location: string,
    recommenderId: GcpRecommenderIds,
  ) {
    return `projects/${project}/locations/${location}/recommenders/${recommenderId}`
  }

  private async getLocations(
    integration: Partial<Integration>,
  ): Promise<string[]> {
    if (this.recommenderId === GcpRecommenderIds.IDLE_IP_ADDRESS) {
      const regions = await this.prisma.regionMapping.findMany({
        where: {
          provider: 'GCP',
        },
        select: {
          regionId: true,
        },
      })
      return regions.map((r) => r.regionId)
    } else if (this.recommenderId === GcpRecommenderIds.IDLE_IMAGE)
      return ['global']
    return await this.zone.fetchAllFromCache(integration)
  }

  private async getClient(credentials?: CipherData) {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const auth = new googleapis.auth.GoogleAuth({
      scopes: [GCP_API_SCOPES.CLOUD_PLATFORM],
      credentials: decryptedCredentials,
    })
    return auth.getClient()
  }

  async fetchAll(
    integration: Partial<Integration>,
  ): Promise<Schema$GoogleCloudRecommenderV1Recommendation[]> {
    const { cloudIdentity: project, credentials } = integration
    const authClient = await this.getClient(credentials as CipherData)

    //TODO: Run async by zones
    const locations = await this.getLocations(integration)
    const recommendations: Schema$GoogleCloudRecommenderV1Recommendation[] = []
    for (const loc of locations) {
      try {
        // Parent is a GCP's definition
        const parent = GcpRecommenderBase.buildProjectRecommenderParent(
          project,
          loc,
          this.recommenderId,
        )
        const response =
          await recommender.projects.locations.recommenders.recommendations.list(
            {
              parent,
              auth: authClient,
            },
          )
        const responseData = response.data.recommendations || []
        recommendations.push(...responseData)
      } catch (e) {
        this.logger.warn(
          `Error get recommender. ID: ${this.recommenderId}. Location: ${loc}.`,
          e,
        )
      }
    }
    return recommendations
  }

  extractResourceNamesFromRecommendations(
    recommendations: Schema$GoogleCloudRecommenderV1Recommendation[],
  ): string[] {
    const names = []
    for (const rec of recommendations) {
      names.push(GcpRecommenderBase._extractResourceName(rec))
    }
    return names
  }

  static _extractResourceName(
    recommendation: Schema$GoogleCloudRecommenderV1Recommendation,
  ): string {
    if (recommendation.content.overview?.resourceName) {
      return recommendation.content.overview?.resourceName
    } else if (
      recommendation.content.overview?.resource &&
      recommendation.content.overview?.slice(-1)?.[0]
    ) {
      return recommendation.content.overview?.slice(-1)[0]
    }
    return ''
  }

  static _extractRecommendationId(
    recommendation: Schema$GoogleCloudRecommenderV1Recommendation,
  ): string {
    return recommendation.name.match('recommendations/(.*?)$')?.[1] || ''
  }

  async getRecommendationIdResourceDataMap(
    integration: Integration,
    recommendations: Schema$GoogleCloudRecommenderV1Recommendation[],
    resourceType: ResourceTypeEnum,
  ): Promise<{ [key: string]: number }> {
    //TODO: Refactor this
    const names = this.extractResourceNamesFromRecommendations(recommendations)
    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integration: {
              id: integration.id,
              orgId: integration.orgId,
              isDeleted: false,
            },
            resourceType: {
              name: resourceType,
            },
            isDeleted: false,
          },
          name: {
            in: names,
          },
          isDeleted: false,
        },
      })
    const nameIdMap = {}

    //TODO: FIXME: WRONG!! MISSING RESOURCE TYPE CHECK
    for (const resource of resourceData) {
      nameIdMap[resource.name] = resource.id
    }

    const recIdResourceIdMap: {
      [key: string]: number
    } = {}

    for (const recommendation of recommendations) {
      recIdResourceIdMap[
        GcpRecommenderBase._extractRecommendationId(recommendation)
      ] = nameIdMap[GcpRecommenderBase._extractResourceName(recommendation)] // id of resourceData
    }
    return recIdResourceIdMap
  }

  async dismissRecommendation(
    integration: Partial<Integration>,
    recommendation: Recommendation,
  ): Promise<void> {
    const variant =
      recommendation.variant as Schema$GoogleCloudRecommenderV1Recommendation
    const { credentials } = integration
    const authClient = await this.getClient(credentials as CipherData)
    await recommender.projects.locations.recommenders.recommendations.markClaimed(
      {
        name: recommendation.variant.name,
        auth: authClient,
        requestBody: {
          etag: variant.etag,
        },
      },
    )
  }
}
