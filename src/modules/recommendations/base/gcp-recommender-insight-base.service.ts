import { google as googleapis } from 'googleapis'
import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { GCPRecommenderInsights } from '@common/constants/recommenders.constant'
import { ZonesService } from '../../cloud-resources/ce/zones/zones.service'
import { Integration } from '@prisma/client'
import { Schema$GoogleCloudRecommenderV1Insight } from '@common/interfaces/gcp/googleapis/recommendations.interface'
import { GCP_API_SCOPES } from '@common/enums/gcp-api-scopes.enum'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

const recommender = googleapis.recommender('v1')

@Injectable()
export class GCPRecommenderInsightBase {
  private logger = new Logger(GCPRecommenderInsightBase.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly zone: ZonesService,
    private readonly insightTypeId: GCPRecommenderInsights,
    private readonly securityService: SecurityService,
  ) {}

  private static buildProjectInsightTypes(
    project: string,
    location: string,
    insightTypeId: GCPRecommenderInsights,
  ) {
    return `projects/${project}/locations/${location}/insightTypes/${insightTypeId}`
  }

  async fetchAll(
    integration: Partial<Integration>,
  ): Promise<Schema$GoogleCloudRecommenderV1Insight[]> {
    const { cloudIdentity: project, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const auth = new googleapis.auth.GoogleAuth({
      scopes: [GCP_API_SCOPES.CLOUD_PLATFORM],
      credentials: decryptedCredentials as any,
    })

    const authClient = await auth.getClient()

    const zones = await this.zone.fetchAllFromCache(integration)
    const insightsAllZones: Schema$GoogleCloudRecommenderV1Insight[] = []
    for (const zone of zones) {
      try {
        const response =
          await recommender.projects.locations.insightTypes.insights.list({
            parent: GCPRecommenderInsightBase.buildProjectInsightTypes(
              project,
              zone,
              this.insightTypeId,
            ),
            auth: authClient,
          })
        const insights = response.data.insights || []
        insightsAllZones.push(...insights)
      } catch (e) {
        this.logger.warn(
          `Error get recommender insight. ID: ${this.insightTypeId}. Zone: ${zone}.`,
        )
      }
    }
    return insightsAllZones
  }
}
