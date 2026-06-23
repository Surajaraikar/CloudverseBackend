import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CountCloudResourceEntity {
  @Field(() => Int, { nullable: false })
  value: number
}
