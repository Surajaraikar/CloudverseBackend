import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ProductPodMappingService {
  constructor(private readonly prisma: PrismaService) {}

  async getPodResourceDataIds(
    orgId: number,
    productId: number,
  ): Promise<number[]> {
    const pods = await this.prisma.productPodMapping.findMany({
      where: {
        isDeleted: false,
        productId,
        orgId,
      },
      select: {
        pod: {
          select: {
            containerNode: {
              select: {
                container: {
                  select: {
                    resourceDataId: true,
                  },
                },
              },
            },
          },
        },
      },
    })

    return pods
      .map((pod) => pod.pod?.containerNode?.container?.resourceDataId)
      .filter((id) => id)
  }
}
