import { Prisma } from '@prisma/client'

export type RawPaginationQuery = {
  paginationQuery: Prisma.Sql
  orderQuery: Prisma.Sql
  filterQuery: Prisma.Sql
}

export type RawPaginationQueryArgs<OrderType, FilterType> = {
  skip: number
  take: number
  order?: OrderType
  filter?: FilterType
}

export type SqlCount = { count?: number }
