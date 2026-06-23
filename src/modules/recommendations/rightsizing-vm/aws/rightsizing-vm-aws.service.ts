import { Injectable, Logger } from '@nestjs/common'
import {
  CostExplorerClient,
  GetRightsizingRecommendationCommand,
  RecommendationTarget,
} from '@aws-sdk/client-cost-explorer'
import { GetRightsizingRecommendationCommandInput } from '@aws-sdk/client-cost-explorer/dist-types/commands/GetRightsizingRecommendationCommand'
import { Integration } from '../../../integrations/entities/integration.entity'
import { RightsizingRecommendation } from '@aws-sdk/client-cost-explorer/dist-types/models/models_0'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class AwsRightsizingVmRecommendationService {
  private readonly logger = new Logger(
    AwsRightsizingVmRecommendationService.name,
  )
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<Array<RightsizingRecommendation>> {
    const rightsizingRecommendations = await this.getRightsizingRecommendation(
      integration,
    )

    // TODO: get recommendations details, another option is to use the recommendations details endpoint
    return rightsizingRecommendations
  }

  private async getRightsizingRecommendation(
    integration: Integration,
    region?: AwsRegionsEnum,
  ): Promise<Array<RightsizingRecommendation>> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const input: GetRightsizingRecommendationCommandInput = {
      Service: 'AmazonEC2',
      Configuration: {
        RecommendationTarget: RecommendationTarget.CROSS_INSTANCE_FAMILY,
        BenefitsConsidered: true,
      },
    }
    const client = new CostExplorerClient({
      credentials: decryptedCredentials,
      region: region || 'global',
    })

    const command = new GetRightsizingRecommendationCommand(input)
    const response = await client.send(command)
    return response.RightsizingRecommendations
  }
}
