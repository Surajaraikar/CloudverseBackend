import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class HelperService {
  constructor(private readonly prisma: PrismaService) {}

  async paginated<T>(
    modelName: string,
    where: any,
    nodes: any[],
    skip = 0,
    take = 10,
  ): Promise<T> {
    const currentPage = ((skip / take) >> 0) + 1

    const countAfter = await this.prisma[modelName].count({
      where,
      skip: skip + take,
      take,
    })

    const totalCount = await this.prisma[modelName].count({ where })
    const nodeCount = nodes.length

    const hasPrevPage = currentPage > 1
    const hasNextPage = countAfter > 0

    const result = {
      pageInfo: {
        currentPage,
        hasNextPage,
        hasPrevPage,
        nodeCount,
      },
      nodes,
      totalCount,
    } as unknown as T

    return result
  }
}
