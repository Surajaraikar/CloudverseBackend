import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsCloudFrontStreamingDistributionSummaryInterface } from '@modules/cloud-resources/cdn/cloudfront/cloudfront-streaming-distribution/aws/aws-cloudfront-streaming-distribution.service'

export default function AwsCloudFrontStreamingDistributionTransform(
  cloudFrontStreamingDistribution: AwsCloudFrontStreamingDistributionSummaryInterface,
): ResourceDataInterface {
  const { Id, DomainName, Status, Enabled, LastModifiedTime } =
    cloudFrontStreamingDistribution
  const combinedStatus = `${Status.toLocaleUpperCase()}_${
    Enabled ? 'ENABLED' : 'DISABLED'
  }`
  return {
    cloudId: Id,
    name: DomainName,
    resourceCreatedTime: LastModifiedTime,
    variant: cloudFrontStreamingDistribution,
    resourceState:
      (Status &&
        ResourceStateMapper.CLOUDFRONT_DISTRIBUTION.AWS[combinedStatus]) ||
      ResourceDataState.UNKNOWN,
    // regionId is not available due to CloudFront is a global service
  }
}
