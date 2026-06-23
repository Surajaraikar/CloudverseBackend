import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsNetworkDomainTransform(
  domain: any,
): ResourceDataInterface {
  const { DomainName } = domain
  return {
    cloudId: DomainName,
    name: domain?.Tags?.find((i) => i.Key === 'Name')?.Value || DomainName,
    variant: domain,
  }
}
