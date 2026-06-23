import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { ServicePricingType } from '../types/service-pricing-type'

@Injectable()
export abstract class ServicePricingBase {
  protected logger = new Logger(ServicePricingBase.name)

  constructor(private readonly prisma: PrismaService) {}

  async saveToDB(): Promise<void> {
    const data = await this.fetchAll()
    await this.prisma.servicePricing.createMany({
      data,
      skipDuplicates: true,
    })
  }

  protected abstract fetchAll(): Promise<ServicePricingType[]>
}
