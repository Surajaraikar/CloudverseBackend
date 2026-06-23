import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { CloudFrontDistributionService } from './cloudfront-distribution.service'
import { AwsCloudFrontDistributionService } from './aws/aws-cloudfront-distribution.service'

@Module({
  imports: [SecurityModule],
  providers: [AwsCloudFrontDistributionService, CloudFrontDistributionService],
  exports: [CloudFrontDistributionService],
})
export class CloudFrontDistributionModule {}
