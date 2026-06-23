import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ServiceAnomalyStatusChangeEntity {
  @Field(() => Int)
  id: number

  @Field(() => Int)
  orgId: number

  @Field(() => Int, { nullable: true })
  integrationId?: number | null

  @Field(() => String, { nullable: true })
  integrationName?: string

  @Field(() => String, { nullable: true })
  identity?: string | null

  @Field(() => String, { nullable: true })
  identityName?: string | null

  @Field(() => String)
  serviceName: string

  @Field(() => String)
  oldStatus: string

  @Field(() => String)
  newStatus: string

  @Field(() => String)
  reason: string

  @Field(() => Int)
  actorUserId: number

  @Field(() => String, { nullable: true })
  actorUserName?: string

  @Field(() => String)
  changedAt: string
} 
