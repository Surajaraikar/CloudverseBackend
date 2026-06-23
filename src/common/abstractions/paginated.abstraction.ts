import { Field, ObjectType, Int } from '@nestjs/graphql'
import { Type } from '@nestjs/common'
import { PageInfo } from '../dtos/page-info.output'

export interface IPaginatedType<T> {
  pageInfo: PageInfo
  nodes: T[]
  totalCount: number
  totalSaving?: number
  lastUpdatedAt?: Date
}

export function PaginatedAbstraction<T>(
  classRef: Type<T>,
): Type<IPaginatedType<T>> {
  @ObjectType({ isAbstract: true })
  abstract class PaginatedType implements IPaginatedType<T> {
    @Field(() => PageInfo)
    pageInfo: PageInfo

    @Field(() => [classRef], { nullable: true })
    nodes: T[]

    @Field(() => Int)
    totalCount: number

    @Field(() => Date)
    lastUpdatedAt?: Date
  }

  return PaginatedType as Type<IPaginatedType<T>>
}
