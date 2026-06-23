import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayStage } from '@modules/cloud-resources/platform/api-gateway/api-gateway-stage/aws/aws.service'

export default function AwsApiGatewayDomainNameTransform(
  stage: ApiGatewayStage,
): ResourceDataInterface {
  const { deploymentId, stageName, region, createdDate } = stage

  return {
    cloudId: deploymentId,
    name: stageName,
    variant: stage,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: region,
    resourceCreatedTime: createdDate ? new Date(createdDate) : undefined,
  }
}
