import { Field } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { ResourceType } from '../resource-type/resource-type.model'
import { ResourceCategoryCount } from './resource-category-count.output'
import { ResourceCategoryType } from '../prisma/resource-category-type.enum'

@ObjectType()
export class ResourceCategory {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => String, { nullable: true })
  label!: string | null

  @Field(() => ResourceCategoryType, {
    nullable: false,
    defaultValue: 'SYSTEM',
  })
  type!: keyof typeof ResourceCategoryType

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => [ResourceType], { nullable: true })
  resourceTypes?: Array<ResourceType>

  @Field(() => ResourceCategoryCount, { nullable: false })
  _count?: ResourceCategoryCount
}
