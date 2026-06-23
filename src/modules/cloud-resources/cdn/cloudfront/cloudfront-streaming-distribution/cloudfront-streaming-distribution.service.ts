import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsCloudFrontStreamingDistributionService } from './aws/aws-cloudfront-streaming-distribution.service'
import AwsCloudFrontStreamingDistributionTransform from '@common/transforms/aws/dns-cloudfront-streaming-distribution.transform'

@Injectable()
export class CloudFrontStreamingDistributionService
  implements CloudResourceInterface
{
  private logger = new Logger(CloudFrontStreamingDistributionService.name)
  constructor(
    private readonly awsCloudFrontStreamingDistributionService: AwsCloudFrontStreamingDistributionService,
  ) {}

  async fetchAll(jobInfoId: number, integration: Integration): Promise<any> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsCloudFrontStreamingDistributionService.fetchAll(
            integration,
          )
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsCloudFrontStreamingDistributionTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
