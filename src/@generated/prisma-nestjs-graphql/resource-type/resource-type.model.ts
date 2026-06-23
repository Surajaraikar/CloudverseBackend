import { Field, Int, ObjectType } from '@nestjs/graphql'
import { ResourceCategory } from '../resource-category/resource-category.model'
import { JobInfo } from '../job-info/job-info.model'
import { ResourceTypeCount } from './resource-type-count.output'

@ObjectType()
export class ResourceType {

  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => String, { nullable: true })
  label?: string | null

  @Field(() => Int, { nullable: true })
  categoryId?: number

  @Field(() => ResourceCategory, { nullable: false })
  category?: ResourceCategory

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @Field(() => Date, { nullable: true })
  updatedAt?: Date

  @Field(() => [JobInfo], { nullable: true })
  jobInfo?: Array<JobInfo>

  @Field(() => ResourceTypeCount, { nullable: true })
  _count?: ResourceTypeCount
}
