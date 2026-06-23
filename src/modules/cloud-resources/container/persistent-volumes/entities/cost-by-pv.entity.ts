import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CostByPersistentVolumeNameEntity {
  @Field(() => Float)
  trueCost: number

  @Field(() => Float)
  onDemandCost: number

  @Field(() => String)
  persistentVolumeName: string
}
