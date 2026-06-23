import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
} from 'class-validator'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

export class AggregateCostRangeTimeDto {
  @IsNumber()
  @IsNotEmpty()
  orgId: number

  @IsDate()
  @IsNotEmpty()
  startDate: Date

  @IsDate()
  @IsNotEmpty()
  endDate: Date

  @IsOptional()
  @IsEnum(CloudProvider)
  provider?: CloudProvider

  @IsOptional()
  @IsEnum(ResourceTypeEnum, { each: true })
  resourceTypeNames?: Array<ResourceTypeEnum>
}
