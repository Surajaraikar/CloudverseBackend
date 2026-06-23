import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PersistentVolumesOverviewEntity {
  @Field(() => String, { nullable: true })
  label: string

  @Field(() => String, { nullable: true })
  displayName: string

  @Field(() => Number, { nullable: true })
  value: number
}
