import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ServicesNameEntity {
  @Field(() => [String], { nullable: false })
  services: string[]
}
