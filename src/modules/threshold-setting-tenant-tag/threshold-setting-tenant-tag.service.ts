import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { ThresholdType } from '@prisma/client'

@Injectable()
export class ThresholdSettingTenantTagService {
  private logger = new Logger(this.constructor.name)
  constructor(private readonly prisma: PrismaService) {}

  async findByOrgId(orgId: number, type: ThresholdType): Promise<string[]> {
    const tags = await this.prisma.thresholdSettingTenantTag.findMany({
      where: {
        orgId,
        type: type,
      },
    })

    return tags.map((tag) => tag.value)
  }
}
