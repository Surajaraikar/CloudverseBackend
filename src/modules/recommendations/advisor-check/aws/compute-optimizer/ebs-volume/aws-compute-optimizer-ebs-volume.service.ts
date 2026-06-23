import { Injectable, Logger } from '@nestjs/common'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import {
  ComputeOptimizer,
  GetEBSVolumeRecommendationsCommandInput,
} from '@aws-sdk/client-compute-optimizer'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { SecurityService } from '../../../../../security/security.service'
import { CipherData } from '../../../../../../common/types/cipher-credentials'

@Injectable()
export class AwsComputeOptimizerEBSVolumeService
  implements RecommenderInterface
{
  private logger = new Logger(AwsComputeOptimizerEBSVolumeService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchEBSVolumeRecommendations(
    credentials: CipherData,
    region: AwsRegionsEnum,
    params?: GetEBSVolumeRecommendationsCommandInput,
  ) {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ComputeOptimizer({
      credentials: decryptedCredentials,
      region: region || 'global',
    })

    const args: GetEBSVolumeRecommendationsCommandInput = {
      /** input parameters */
      ...params,
    }
    try {
      const resp = await client.getEBSVolumeRecommendations(args)
      return resp
    } catch (error) {
      this.logger.error(error.message, error.stack)
    }
  }

  async fetchAll(): Promise<any[]> {
    return []
  }
}
