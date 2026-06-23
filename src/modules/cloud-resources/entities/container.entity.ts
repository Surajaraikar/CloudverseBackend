import { TagInterface } from '@common/interfaces/tag.interface'
import { GraphQLJSONObject } from 'graphql-type-json'
import { ResourceData } from '@generated/prisma-nestjs-graphql/resource-data/resource-data.model'
import { Field, Float, ObjectType } from '@nestjs/graphql'
import { CustomRegionEntity } from './resource-data.entity'

@ObjectType()
export class ContainerDataModel extends ResourceData {
  @Field(() => [GraphQLJSONObject])
  tags: TagInterface[]

  @Field(() => Float, { nullable: true })
  accruedCost: number

  @Field(() => Float, {
    nullable: true,
    description: 'Cost based on requested duration time',
  })
  cost: number

  @Field(() => CustomRegionEntity, { nullable: true })
  region?: CustomRegionEntity
}
