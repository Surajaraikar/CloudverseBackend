import { Field, ObjectType, OmitType } from '@nestjs/graphql'
import { PersistentVolumeClaimDetailEntity } from './pvc-detail.entity'

@ObjectType()
export class PersistentVolumeDetailEntity extends OmitType(
  PersistentVolumeClaimDetailEntity,
  ['containerPod', 'containerNamespace', 'containerPV'],
) {
  @Field(() => Number, { nullable: true })
  averageMonthlyCost?: number

  @Field(() => Number, { nullable: true })
  monthToDateCost?: number
}
