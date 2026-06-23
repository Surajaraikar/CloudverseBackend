import { Field, Int, ObjectType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@ObjectType()
export class IntegrationsBelongPerspectiveOrTenant {
  @Field(() => Int)
  id: number

  @Field(() => String)
  provider: string

  @Field(() => String)
  name: string

  @Field(() => String)
  cloudIdentity?: string
}

export class CostLevelByIntegrations {
  @IsOptional()
  @Field(() => [Int], { nullable: true })
  integrationIdsAssetsLevel: number[]

  @IsOptional()
  @Field(() => [Int], { nullable: true })
  integrationIdsServicesLevel: number[]
}

export class ResourceIdService {
  @IsOptional()
  @Field(() => String)
  resourceId: string

  @IsOptional()
  @Field(() => String)
  service: string
}
