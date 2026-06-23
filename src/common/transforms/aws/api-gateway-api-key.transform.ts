import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayApiKey } from '@modules/cloud-resources/platform/api-gateway/api-gateway-api-key/aws/aws.service'

export default function AwsApiGatewayApiKeyTransform(
  apiKey: ApiGatewayApiKey,
): ResourceDataInterface {
  const { id, name, region, enabled, createdDate } = apiKey

  return {
    cloudId: id,
    name: name,
    variant: apiKey,
    resourceState: enabled
      ? ResourceDataState.ACTIVE
      : ResourceDataState.UNKNOWN,
    regionId: region,
    resourceCreatedTime: createdDate ? new Date(createdDate) : undefined,
  }
}
