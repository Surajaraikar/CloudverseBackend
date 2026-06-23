import { Injectable } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { CloudProvider } from '@prisma/client'
import { CheckConnectionToCurEntity } from '../entities/check-connection-to-cur.entity'

@Injectable()
export class DatabricksCostAndUsageService extends CostAndUsageBase<
  unknown,
  unknown,
  unknown
> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, CloudProvider.DATABRICKS)
  }

  // TODO: Implement CUR config methods
  getCurConfigUrl() {
    return ''
  }

  async checkConnectionToCur(
    integrationId: number,
  ): Promise<CheckConnectionToCurEntity> {
    return {
      isSuccess: false,
      message: `Method checkConnectionToCur is not implemented for ${this.getProvider()}, integration ${integrationId}`,
    }
  }

  async configureCur(input: unknown): Promise<unknown> {
    throw new Error(
      `Method configureCur is not implemented for ${this.getProvider()}: ${input}`,
    )
  }

  async updateCurConfig(input: unknown): Promise<unknown> {
    throw new Error(
      `Method updateCurConfig is not implemented for ${this.getProvider()}: ${input}`,
    )
  }

  async getCurConfigDetailById(integrationId: number): Promise<unknown> {
    throw new Error(
      `Method getCurConfigDetailById is not implemented for ${this.getProvider()}, integration ${integrationId}`,
    )
  }
}
