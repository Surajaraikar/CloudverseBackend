import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayDomainName } from '@modules/cloud-resources/platform/api-gateway/api-gateway-domain-name/aws/aws.service'

export default function AwsApiGatewayDomainNameTransform(
  domain: ApiGatewayDomainName,
): ResourceDataInterface {
  const { domainName, region, domainNameStatus } = domain

  return {
    cloudId: domainName,
    name: domainName,
    variant: domain,
    resourceState:
      (domainNameStatus &&
        ResourceStateMapper.AWS_API_GATEWAY_DOMAIN_NAME.AWS[
          domainNameStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
