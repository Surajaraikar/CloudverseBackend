import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsNetworkHealthCheckTransform(
  healthCheck: any,
): ResourceDataInterface {
  const { Id } = healthCheck
  return {
    cloudId: Id,
    name: healthCheck?.Tags?.find((i) => i.Key === 'Name')?.Value || Id,
    variant: healthCheck,
  }
}
