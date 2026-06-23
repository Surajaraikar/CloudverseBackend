import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayRestApi } from '@modules/cloud-resources/platform/api-gateway/api-gateway-rest-api/aws/aws.service'

export default function AwsApiGatewayDomainNameTransform(
  restApi: ApiGatewayRestApi,
): ResourceDataInterface {
  const { id, region, name, disableExecuteApiEndpoint, createdDate } = restApi

  return {
    cloudId: id,
    name: name,
    variant: restApi,
    resourceState: disableExecuteApiEndpoint
      ? ResourceDataState.STOPPED
      : ResourceDataState.RUNNING,
    regionId: region,
    resourceCreatedTime: createdDate ? new Date(createdDate) : undefined,
  }
}
