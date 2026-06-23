import { Injectable, Logger } from '@nestjs/common'
import * as AWS from '@aws-sdk/client-compute-optimizer'
import { GetEC2InstanceRecommendationsCommandInput } from '@aws-sdk/client-compute-optimizer/dist-types/commands/GetEC2InstanceRecommendationsCommand'

import { SecurityService } from '@modules/security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'

@Injectable()
export class AwsComputeOptimizerEc2InstanceService
  implements RecommenderInterface
{
  private logger = new Logger(AwsComputeOptimizerEc2InstanceService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchEC2InstanceRecommendations(
    credentials: CipherData,
    region: string,
    params?: GetEC2InstanceRecommendationsCommandInput,
  ) {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new AWS.ComputeOptimizer({
      credentials: decryptedCredentials,
    })

    const args: GetEC2InstanceRecommendationsCommandInput = {
      /** input parameters */
      ...params,
    }
    try {
      const resp = await client.getEC2InstanceRecommendations(args)
      return resp
    } catch (error) {
      this.logger.error(error.message, error.stack)
    }
  }

  async fetchAll(): Promise<any[]> {
    return []
  }
}
