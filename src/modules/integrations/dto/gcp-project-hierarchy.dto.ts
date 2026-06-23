import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class GcpProjectHierarchyDto {
  @Field(() => String, { nullable: true })
  billingAccountId?: string

  @Field(() => String, { nullable: true })
  billingAccountName?: string

  @Field(() => String, { nullable: true })
  errorMessage?: string

  @Field(() => [GcpProjectDto], { nullable: true })
  projects?: GcpProjectDto[]

  @Field(() => [GcpProjectHierarchyDto], { nullable: true })
  subAccounts?: GcpProjectHierarchyDto[]
}

@ObjectType()
export class GcpProjectDto {
  @Field(() => String, { nullable: true })
  projectId?: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => Boolean, { nullable: true })
  isAvailable?: boolean

  @Field(() => Float, { nullable: true })
  cost?: number
}
