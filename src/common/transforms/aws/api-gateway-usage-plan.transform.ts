import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayUsagePlan } from '@modules/cloud-resources/platform/api-gateway/api-gateway-usage-plan/aws/aws.service'

export default function AwsApiGatewayDomainNameTransform(
  plan: ApiGatewayUsagePlan,
): ResourceDataInterface {
  const { id, region, name } = plan

  return {
    cloudId: id,
    name: name,
    variant: plan,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
