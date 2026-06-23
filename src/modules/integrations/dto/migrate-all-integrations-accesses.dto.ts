import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'

@ArgsType()
export class MigrateAllIntegrationsAccessesDto {
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  orgIds?: number[]

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  integrationIds?: number[]
}
