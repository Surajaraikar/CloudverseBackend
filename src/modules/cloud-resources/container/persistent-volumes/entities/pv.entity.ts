import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PersistentVolumesEntity {
  @Field(() => Number)
  id: number

  @Field(() => String)
  name: string

  @Field(() => Int)
  containerId: number

  @Field(() => String)
  containerName: string

  @Field(() => String)
  capacity: string

  @Field(() => String)
  provider: string

  @Field(() => String)
  status: string

  @Field(() => Int)
  resourceDataId: number

  @Field(() => Number)
  totalPVC: number
}
