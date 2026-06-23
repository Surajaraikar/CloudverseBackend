import { ArgsType, Field } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { IsOptional, ValidateNested } from 'class-validator'
import { FindManyIntegrationArgs } from '../../../@generated/prisma-nestjs-graphql/integration/find-many-integration.args'
import { FilterDto } from '../../../common/dtos/filter.dto'
import { FilterType } from '@common/types/filter'

@ArgsType()
export class FindManyIntegrationDto extends FindManyIntegrationArgs {
  @IsOptional()
  @ValidateNested()
  @Type(() => FilterDto)
  @Field(() => FilterDto, { nullable: true })
  filter?: FilterType
}
