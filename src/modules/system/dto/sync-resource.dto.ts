import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsArray, IsEnum } from 'class-validator'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudProvider } from '@prisma/client'

@ArgsType()
export class SyncResourceDto {
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  orgIds?: number[]

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  integrationIds?: number[]

  @Field(() => [ResourceTypeEnum], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsEnum(ResourceTypeEnum, { each: true })
  resourceTypes?: ResourceTypeEnum[]
}
