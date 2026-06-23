import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PersistentVolumesClaimEntity {
  @Field(() => Number)
  id: number

  @Field(() => String)
  name: string

  @Field(() => Int)
  containerId: number

  @Field(() => String)
  containerName: string

  @Field(() => Int)
  pvId: number

  @Field(() => String)
  pvName: string

  @Field(() => Int, { nullable: true })
  containerNamespaceId?: number

  @Field(() => String, { nullable: true })
  containerNamespaceName?: string

  @Field(() => String)
  capacity: string

  @Field(() => String)
  provider: string

  @Field(() => String)
  status: string
}
