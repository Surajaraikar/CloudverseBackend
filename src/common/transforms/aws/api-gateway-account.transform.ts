import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ApiGatewayAccount } from '@modules/cloud-resources/platform/api-gateway/api-gateway-account/aws/aws.service'

export default function AwsApiGatewayAccountTransform(
  account: ApiGatewayAccount,
): ResourceDataInterface {
  const { cloudwatchRoleArn, region } = account

  return {
    cloudId: cloudwatchRoleArn,
    name: cloudwatchRoleArn,
    variant: account,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
