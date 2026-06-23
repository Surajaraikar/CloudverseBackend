import { Injectable } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CloudProvider as PrismaCloudProvider } from '@prisma/client'
import IntegrationUtils from '@utils/integration.utils'
import { AnnouncementsQueryInput } from './dto/announcements-query.input'

const DEFAULT_LIMIT = 50
const MAX_LIMIT = 200

@Injectable()
export class AnnouncementsQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async findLatest(query?: AnnouncementsQueryInput, orgId?: number) {
    const limit = Math.min(query?.limit ?? DEFAULT_LIMIT, MAX_LIMIT)
    const offset = Math.max(query?.offset ?? 0, 0)

    if (!orgId) {
      return []
    }

    const allowedProviders = await this.getProvidersByOrg(orgId)
    if (allowedProviders.length === 0) {
      return []
    }

    const where: any = {}
    if (query?.provider) {
      const provider = query.provider as unknown as PrismaCloudProvider
      if (!allowedProviders.includes(provider)) {
        return []
      }
      where.provider = provider
    } else {
      where.provider = { in: allowedProviders }
    }
    if (query?.service) {
      where.service = query.service
    }
    if (query?.type) {
      where.type = this.normalizeType(query.type)
    }

    return this.prisma.announcement.findMany({
      where,
      orderBy: [
        { publishedAt: 'desc' },
        { createdAt: 'desc' },
        { id: 'desc' },
      ],
      take: limit,
      skip: offset,
    })
  }

  private async getProvidersByOrg(
    orgId: number,
  ): Promise<PrismaCloudProvider[]> {
    const integrations = await this.prisma.integration.findMany({
      distinct: ['provider'],
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
      },
      select: {
        provider: true,
      },
    })

    return integrations.map((integration) => integration.provider)
  }

  private normalizeType(value: string): string {
    return value.trim().toLowerCase().replace(/\s+/g, '_')
  }
}
