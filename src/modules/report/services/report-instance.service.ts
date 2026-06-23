import { Injectable, Logger } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { ReportInstanceEntity } from '../entities/report-instance.entity'

@Injectable()
export class ReportInstanceService {
  private logger = new Logger(this.constructor.name)
  constructor(private readonly prisma: PrismaService) {}

  async getListReportInstance(
    orgId: number,
    reportDefinitionId: number,
  ): Promise<ReportInstanceEntity[]> {
    const where: Prisma.ReportInstanceWhereInput = {
      AND: [
        {
          isDeleted: false,
          report: {
            id: reportDefinitionId,
            isDeleted: false,
            orgId,
          },
        },
      ],
    }
    const orderBy: Prisma.ReportInstanceOrderByWithRelationInput = {
      createdAt: OrderDirection.desc,
    }

    try {
      return await this.prisma.reportInstance.findMany({
        where,
        orderBy,
      })
    } catch (error) {
      this.logger.error(`Error when get list report instance: ${error}`)
    }
  }
}
