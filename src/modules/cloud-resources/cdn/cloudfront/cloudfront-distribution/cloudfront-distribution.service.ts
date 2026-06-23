import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsCloudFrontDistributionService } from './aws/aws-cloudfront-distribution.service'
import AwsCloudFrontDistributionTransform from '@common/transforms/aws/dns-cloudfront-distribution.transform'

@Injectable()
export class CloudFrontDistributionService implements CloudResourceInterface {
  private logger = new Logger(CloudFrontDistributionService.name)
  constructor(
    private readonly awsCloudFrontDistributionService: AwsCloudFrontDistributionService,
  ) {}

  async fetchAll(jobInfoId: number, integration: Integration): Promise<any> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const { cloudData } =
          await this.awsCloudFrontDistributionService.fetchAll(integration)
        return cloudData.map((item) => ({
          jobInfoId,
          ...AwsCloudFrontDistributionTransform(item),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
