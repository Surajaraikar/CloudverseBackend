import { Prisma } from '@prisma/client'
import { IPaginatedType } from '../abstractions/paginated.abstraction'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { BadRequestException } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  RawPaginationQuery,
  RawPaginationQueryArgs,
  SqlCount,
} from '@common/types/raw-pagination-query'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
export namespace PaginationUtils {
  export async function buildPaginated<T>(
    prismaClientModel: any,
    nodes: any[],
    query: any,
    args: any = {},
  ): Promise<IPaginatedType<T>> {
    const { skip, take, ..._query } = query

    // Cannot use include when query count
    delete _query.include

    const currentPage = ((skip / take) >> 0) + 1

    const countAfterPromise = prismaClientModel.count({
      ..._query,
      skip: skip + take,
      take,
    })
    const totalCountPromise = prismaClientModel.count({ ..._query })
    const [countAfter, totalCount] = await Promise.all([
      countAfterPromise,
      totalCountPromise,
    ])

    const nodeCount = nodes.length
    const hasPrevPage = currentPage > 1
    const hasNextPage = countAfter > 0
    return {
      pageInfo: {
        currentPage,
        hasNextPage,
        hasPrevPage,
        nodeCount,
      },
      nodes,
      totalCount,
      ...args,
    }
  }

  export function buildManualPaginated<T>(
    nodes: T[],
    skip: number,
    take: number,
    totalCount: number,
    ignoreSliceNodes = false,
  ): IPaginatedType<T> {
    const slicedNodes = ignoreSliceNodes
      ? nodes
      : nodes.slice(skip, skip + take)

    let currentPage = ((skip / take) >> 0) + 1

    if (skip && currentPage === 1) {
      currentPage = 2
    }

    const nodeCount = slicedNodes.length
    const hasPrevPage = currentPage > 1
    const hasNextPage = skip + nodeCount < totalCount

    return {
      pageInfo: {
        currentPage,
        hasNextPage,
        hasPrevPage,
        nodeCount,
      },
      nodes: slicedNodes,
      totalCount,
    }
  }

  export function buildManualOrder<NT>(
    nodes: NT[],
    order: Record<string, SortOrder>,
  ): void {
    const orderKeys = Object.keys(order)

    for (const key of orderKeys) {
      const firstNotEmptyNode = nodes.find((node) => node[key])
      if (!firstNotEmptyNode) {
        continue
      }

      const orderValue = order[key]
      const isAsc = orderValue === SortOrder.asc

      switch (typeof firstNotEmptyNode[key]) {
        case 'string':
          nodes.sort((a, b) => {
            const aValue = a[key] as string
            const bValue = b[key] as string

            return isAsc
              ? aValue.localeCompare(bValue)
              : bValue.localeCompare(aValue)
          })

          break

        case 'number':
          nodes.sort((a, b) => {
            const aValue = a[key] as number
            const bValue = b[key] as number
            return isAsc ? aValue - bValue : bValue - aValue
          })

          break

        default:
          throw new BadRequestException('Invalid order type')
      }
    }
  }

  export async function buildRawPaginated<T>(
    prisma: PrismaService,
    nodes: T[],
    listQuery: Prisma.Sql | string,
    skip: number,
    take: number,
    isFetchAll = false,
    lastUpdatedAt?: Date,
  ): Promise<IPaginatedType<T>> {
    if (!nodes.length) {
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes,
        totalCount: 0,
        lastUpdatedAt,
      }
    }

    let counts: SqlCount[] = [
      {
        count: 0,
      },
    ]
    try {
      if (typeof listQuery === 'string') {
        if (listQuery) {
          const query = `SELECT COUNT(list.*)::INT AS count FROM (${listQuery}) AS list`
          counts = await prisma
            .connectSlaveDB()
            .$queryRawUnsafe<SqlCount[]>(query)
        }
      } else {
        const query = Prisma.sql`SELECT COUNT(list.*)::INT AS count FROM (${listQuery}) AS list`
        counts = await prisma.connectSlaveDB().$queryRaw<SqlCount[]>(query)
      }

      const currentPage = ((skip / take) >> 0) + 1
      const totalCount = isFetchAll ? nodes.length : counts[0]?.count || 0
      const nodeCount = nodes.length
      const hasNextPage = totalCount > skip + nodeCount
      const hasPrevPage = skip > 0

      return {
        pageInfo: {
          currentPage,
          hasNextPage: isFetchAll ? false : hasNextPage,
          hasPrevPage: isFetchAll ? false : hasPrevPage,
          nodeCount,
        },
        nodes,
        totalCount,
        lastUpdatedAt,
      }
    } catch (e) {
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  export function buildRawPaginationQuery<OrderType, FilterType>(
    arg: RawPaginationQueryArgs<OrderType, FilterType>,
  ): RawPaginationQuery {
    const { skip, take, order, filter } = arg
    const sortColumnName = order ? Object.keys(order)[0] : null
    const sortDirection = order ? Object.values(order)[0] : null
    const filterColumnName = filter ? Object.keys(filter)[0] : null
    const filterColumnValue = filter ? Object.values(filter)[0] : null
    const paginationQuery = Prisma.sql`OFFSET ${skip} LIMIT ${take}`

    const filterQuery: Prisma.Sql =
      filterColumnName && filterColumnValue
        ? Prisma.sql([`${filterColumnName} ILIKE '%${filterColumnValue}%'`])
        : Prisma.sql`TRUE`

    const orderQuery: Prisma.Sql =
      sortColumnName && sortDirection
        ? Prisma.sql([`ORDER BY "${sortColumnName}" ${sortDirection}`])
        : Prisma.empty

    return {
      paginationQuery,
      orderQuery,
      filterQuery,
    }
  }
}
