import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ProductNamespaceMappingService {
  constructor(private readonly prisma: PrismaService) {}

  async getNamespaceResourceDataIds(
    orgId: number,
    productId: number,
  ): Promise<number[]> {
    const namespaces = await this.prisma.productNamespaceMapping.findMany({
      where: {
        isDeleted: false,
        productId,
        orgId,
      },
      select: {
        namespace: {
          select: {
            container: {
              select: {
                resourceDataId: true,
              },
            },
          },
        },
      },
    })

    return namespaces
      .map((namespace) => namespace.namespace?.container?.resourceDataId)
      .filter((id) => id)
  }
}
