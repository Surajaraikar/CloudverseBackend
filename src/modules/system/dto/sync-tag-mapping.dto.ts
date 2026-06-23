import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class SyncTagMappingDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  orgId?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  integrationId?: number
}
