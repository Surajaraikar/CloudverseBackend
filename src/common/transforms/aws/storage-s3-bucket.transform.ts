import { Bucket } from '@aws-sdk/client-s3'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsStorageS3BucketTransform(
  bucket: Bucket,
): ResourceDataInterface {
  const { Name, CreationDate } = bucket
  return {
    cloudId: Name,
    name: Name,
    variant: bucket,
    resourceCreatedTime: CreationDate,
    regionId: (bucket as any)?.region,
  }
}
