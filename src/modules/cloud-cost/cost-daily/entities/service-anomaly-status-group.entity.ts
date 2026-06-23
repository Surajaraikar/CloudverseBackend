import { Field, Int, ObjectType } from '@nestjs/graphql'
import { ServiceAnomalyStatusChangeEntity } from './service-anomaly-status-change.entity'

@ObjectType()
export class ServiceAnomalyStatusGroupEntity {
  @Field(() => Int, { nullable: true })
  integrationId?: number | null

  @Field(() => String, { nullable: true })
  integrationName?: string

  @Field(() => String, { nullable: true })
  identity?: string | null

  @Field(() => String, { nullable: true })
  identityName?: string | null

  @Field(() => [ServiceAnomalyStatusChangeEntity])
  changes: ServiceAnomalyStatusChangeEntity[]
} 
