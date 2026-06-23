import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { PrismaService } from '../../prisma/prisma.service'
import { AwsCreditDiscountApiService } from './aws/aws.service'
import { GcpCreditDiscountApiService } from './gcp/gcp.service'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RedlockService } from '@modules/redlock/redlock.service'
import moment from 'moment'
import { CreditAllocationService } from '@modules/credit-allocation/credit-allocation.service'
import { DateRange } from '@common/entities/date-range.entity'
import { Prisma } from '@prisma/client'

@Injectable()
export class CreditDiscountService {
  private logger = new Logger(CreditDiscountService.name)
  constructor(
    readonly prisma: PrismaService,
    private readonly awsCreditDiscountApiService: AwsCreditDiscountApiService,
    private readonly gcpCreditDiscountApiService: GcpCreditDiscountApiService,
    private readonly redlockService: RedlockService,
    private readonly creditAllocationService: CreditAllocationService,
  ) {}

  async fetchAll(integration: Integration, range?: DateRange): Promise<any> {
    try {
      const { provider } = integration
      let data: any
      switch (provider) {
        case CloudProvider.AWS: {
          data = await this.awsCreditDiscountApiService.fetchAll(
            integration,
            range,
          )
          break
        }
        case CloudProvider.GCP: {
          data = await this.gcpCreditDiscountApiService.fetchAll(integration)
          break
        }
      }

      if (data?.length) {
        // remove old data
        await this.prisma.creditDiscountByIntegration.deleteMany({
          where: {
            integration: {
              id: integration.id,
            },
            OR: data.map((item) => {
              return {
                date: item.date,
              }
            }),
          },
        })
        return await this.prisma.creditDiscountByIntegration.createMany({
          data: data,
          skipDuplicates: true,
        })
      }
    } catch (e) {
      this.logger.error(e)
      this.logger.warn(
        `Cost from credit & discount is not supported for provider ${integration.provider}`,
      )
    }
  }

  async reallocateCreditDiscountConfig(
    orgId: number,
    creditDiscountId: number,
  ): Promise<void> {
    const creditDiscount = await this.prisma.creditDiscount.findUnique({
      where: {
        id: creditDiscountId,
      },
    })
    if (!creditDiscount) {
      throw new Error('Credit discount not found')
    }

    const currentPeriod: DateRange = {
      from: moment.utc(creditDiscount.date).startOf('month').toDate(),
      to: moment.utc().toDate(),
    }

    const creditAllocation =
      await this.creditAllocationService.getCreditAllocationDetail(orgId, {
        id: creditDiscountId,
        period: currentPeriod,
      })

    const creditAllocationConfigs = creditAllocation?.perspectiveConfigs?.nodes

    const existingCreditAllocationConfigData = creditAllocationConfigs
      .filter((config) => config.allocatedId)
      .map((config): Prisma.CreditDiscountConfigCreateManyInput => {
        return {
          creditDiscountId: creditDiscountId,
          orgId,
          date: currentPeriod.from,
          unit: config.allocatedUnit,
          amountInUsd: Number.isNaN(config.shareOnDemandCost)
            ? 0
            : config.shareOnDemandCost,
          type: config.allocatedType,
          amount: Number.isNaN(config.allocatedAmount)
            ? 0
            : config.allocatedAmount,
          perspectiveId: config.id,
        }
      })

    const existingCreditAllocationConfigIds = creditAllocationConfigs.map(
      (config) => config.allocatedId,
    )

    return this.prisma
      .$transaction(async (tx): Promise<void> => {
        await tx.creditDiscountConfig.deleteMany({
          where: {
            id: { in: existingCreditAllocationConfigIds },
          },
        })

        await tx.creditDiscountConfig.createMany({
          data: existingCreditAllocationConfigData,
        })
      })
      .catch((e) => {
        this.logger.warn(e)
      })
  }

  async aggregateCreditDiscount(orgId: number) {
    const keyLock = `credit-discount-aggregate-${orgId}`
    const lockRedis = await this.redlockService.lock(keyLock, 5000)
    try {
      const creditDiscountIntegrations =
        await this.prisma.creditDiscountByIntegration.groupBy({
          _sum: {
            amountInUsd: true,
          },
          by: ['date', 'provider', 'name', 'type'],
          where: {
            orgId: orgId,
            integration: {
              isDeleted: false,
              orgId: orgId,
            },
          },
        })

      const dataMapping = {}

      for (const item of creditDiscountIntegrations) {
        const key = `${item.date}-${item.provider}-${item.name}-${item.type}`
        const dataToSave = {
          date: moment.utc(item.date).toDate(),
          orgId: orgId,
          name: item.name,
          provider: item.provider,
          type: item.type,
          amountInUsd: item._sum.amountInUsd,
        }
        dataMapping[key] = dataToSave
      }

      const creditDiscount = await this.prisma.creditDiscount.findMany({
        where: {
          orgId: orgId,
        },
      })

      if (creditDiscount?.length) {
        const creditDiscountMapping = {}
        for (const item of creditDiscount) {
          const key = `${item.date}-${item.provider}-${item.name}-${item.type}`
          creditDiscountMapping[key] = item.id
        }

        for (const item of creditDiscount) {
          try {
            const key = `${item.date}-${item.provider}-${item.name}-${item.type}`
            if (dataMapping[key]) {
              // update
              await this.prisma.creditDiscount.update({
                where: {
                  id: item.id,
                },
                data: dataMapping[key],
              })

              // reallocate credit discount config - disabled after discussion with @trlong357 - confirmed by @anhpq2
              // await this.reallocateCreditDiscountConfig(orgId, item.id)
              delete creditDiscountMapping[key]
              delete dataMapping[key]
            }
          } catch (e) {
            this.logger.warn(e)
          }
        }

        if (orgId !== Number(process.env.DRL_ORG_ID)) {
          const itemsToDeleteIds = Object.values(creditDiscountMapping)
          this.logger.log({
            describe: 'itemsToDeleteIds',
            itemsToSave: itemsToDeleteIds.length,
          })
          if (itemsToDeleteIds?.length) {
            await this.prisma.creditDiscountConfig.deleteMany({
              where: {
                creditDiscountId: {
                  in: itemsToDeleteIds as number[],
                },
              },
            })
            await this.prisma.creditDiscount.deleteMany({
              where: {
                id: {
                  in: itemsToDeleteIds as number[],
                },
              },
            })
          }
        }
      }

      const itemsToSave = Object.values(dataMapping)
      this.logger.log({
        describe: '_itemsToSave',
        itemsToSave: itemsToSave.length,
      })

      if (itemsToSave?.length) {
        await this.prisma.creditDiscount.createMany({
          data: itemsToSave as any[],
          skipDuplicates: true,
        })
      }
    } catch (e) {
      this.logger.warn(e)
    }

    await this.redlockService.unlock(lockRedis)
  }
}
