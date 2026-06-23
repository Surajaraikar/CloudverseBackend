import { TagInterface } from './../../../common/interfaces/tag.interface'
import { GraphQLJSONObject } from 'graphql-type-json'
import { ResourceData } from '../../../@generated/prisma-nestjs-graphql/resource-data/resource-data.model'
import { Field, Float, ObjectType } from '@nestjs/graphql'
import { RegionMapping } from '@generated/prisma-nestjs-graphql/region-mapping/region-mapping.model'

@ObjectType()
export class CustomRegionEntity extends RegionMapping {
  @Field(() => String, { nullable: true })
  label?: string
}

@ObjectType()
export class ResourceDataModel extends ResourceData {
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

  @Field(() => String, { nullable: true })
  machineType?: string
}
