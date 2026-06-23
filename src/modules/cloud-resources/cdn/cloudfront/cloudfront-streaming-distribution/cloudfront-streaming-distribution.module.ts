import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { CloudFrontStreamingDistributionService } from './cloudfront-streaming-distribution.service'
import { AwsCloudFrontStreamingDistributionService } from './aws/aws-cloudfront-streaming-distribution.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsCloudFrontStreamingDistributionService,
    CloudFrontStreamingDistributionService,
  ],
  exports: [CloudFrontStreamingDistributionService],
})
export class CloudFrontStreamingDistributionModule {}
