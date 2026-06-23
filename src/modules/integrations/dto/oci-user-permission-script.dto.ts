import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class OCIUserAndPermissionScript {
  @Field(() => String)
  createUserAndGroupScript: string

  @Field(() => String)
  createPolicyAndGrandPermissionScript: string

  @Field(() => String)
  getTenancyId: string

  @Field(() => String)
  getUserId: string

  @Field(() => [String])
  regions: string[]
}
