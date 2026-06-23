import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBOptionGroupTransform(
  optionGroup: any,
): ResourceDataInterface {
  const { OptionGroupName, regionId, OptionGroupArn } = optionGroup
  return {
    cloudId: OptionGroupArn,
    name: OptionGroupName,
    variant: optionGroup,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: regionId,
  }
}
