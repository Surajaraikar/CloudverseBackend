import moment from 'moment'
import { Prisma } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'

@Injectable()
export class SnapshotMappingDailyService {
  private logger = new Logger(this.constructor.name)
  constructor(private readonly prisma: PrismaService) {}

  public async snapshotProductCommonsServiceMappingDaily() {
    const activeMappings =
      await this.prisma.productCommonServiceMapping.findMany({
        where: {
          isDeleted: false,
        },
        select: {
          id: true,
          productId: true,
          commonServiceId: true,
          percentValue: true,
        },
      })
    if (!activeMappings.length) return { activeMappings }

    const snapshotsCreationData: Prisma.SnapshotProductCommonServiceMappingCreateManyArgs['data'] =
      activeMappings.map((m) => {
        return {
          mappingId: m.id,
          percentValue: m.percentValue,
          date: moment.utc().startOf('day').toDate(),
        }
      })

    try {
      await this.prisma.snapshotProductCommonServiceMapping.createMany({
        data: snapshotsCreationData,
        skipDuplicates: true,
      })
    } catch (error) {
      this.logger.error(error.message, error.stack)
      throw error
    }
    return { activeMappings }
  }

  public async initCommonServiceMappingSnapshot(
    orgId: number,
    commonServiceId: number,
  ) {
    const startOfMonth = moment.utc().startOf('month').toDate()
    const toDay = moment.utc().startOf('day').toDate()

    if (toDay > startOfMonth) {
      let date = startOfMonth

      const commonServiceMappings =
        await this.prisma.commonServiceMapping.findMany({
          where: {
            isDeleted: false,
            commonServiceId,
            orgId,
          },
        })

      const snapshots: Prisma.SnapshotCommonServiceCreateManyInput[] = []

      const baseSnapshots = commonServiceMappings.map(
        (
          commonServiceMapping,
        ): Omit<Prisma.SnapshotCommonServiceCreateManyInput, 'date'> => ({
          resourceDataId: commonServiceMapping.resourceDataId,
          commonServiceId,
          commonServiceName: commonServiceMapping.commonServiceName,
          orgId: commonServiceMapping.orgId,
        }),
      )

      while (date <= toDay) {
        const currentSnapshots = baseSnapshots.map((snapshot) => ({
          ...snapshot,
          date,
        }))

        snapshots.push(...currentSnapshots)
        date = moment(date).add(1, 'day').toDate()
      }

      return this.prisma.snapshotCommonService.createMany({
        data: snapshots,
        skipDuplicates: true,
      })
    }
  }

  public async initProductMappingSnapshot(orgId: number, productId: number) {
    const startOfMonth = moment.utc().startOf('month').toDate()
    const toDay = moment.utc().startOf('day').toDate()

    if (toDay > startOfMonth) {
      let date = startOfMonth

      const productMappings = await this.prisma.productMapping.findMany({
        where: {
          isDeleted: false,
          productId,
          orgId,
        },
      })

      const csMappings = await this.prisma.productCommonServiceMapping.findMany(
        {
          where: {
            isDeleted: false,
            productId,
            orgId,
          },
        },
      )

      const csSnapshots: Prisma.SnapshotProductCommonServiceMappingCreateManyInput[] =
        []

      const rdSnapshots: Prisma.SnapshotProductMappingCreateManyInput[] = []

      const baseCsSnapshots = csMappings.map(
        (
          csMapping,
        ): Omit<
          Prisma.SnapshotProductCommonServiceMappingCreateManyInput,
          'date'
        > => ({
          percentValue: csMapping.percentValue,
          mappingId: csMapping.id,
        }),
      )

      const baseRdSnapshots = productMappings.map(
        (
          productMapping,
        ): Omit<Prisma.SnapshotProductMappingCreateManyInput, 'date'> => ({
          percentValue: productMapping.percentValue,
          resourceDataId: productMapping.resourceDataId,
          productId,
          productName: productMapping.productName,
        }),
      )

      while (date <= toDay) {
        const currentRdSnapshots = baseRdSnapshots.map((snapshot) => ({
          ...snapshot,
          date,
        }))

        const currentCsSnapshots = baseCsSnapshots.map((snapshot) => ({
          ...snapshot,
          date,
        }))

        rdSnapshots.push(...currentRdSnapshots)
        csSnapshots.push(...currentCsSnapshots)
        date = moment(date).add(1, 'day').toDate()
      }

      return this.prisma.connectMasterDB().$transaction([
        this.prisma.snapshotProductMapping.createMany({
          data: rdSnapshots,
          skipDuplicates: true,
        }),
        this.prisma.snapshotProductCommonServiceMapping.createMany({
          data: csSnapshots,
          skipDuplicates: true,
        }),
      ])
    }
  }

  public async snapshotProductMappingDaily() {
    const activeMappings = await this.prisma.productMapping.findMany({
      where: {
        isDeleted: false,
      },
      select: {
        id: true,
        productId: true,
        productName: true,
        resourceDataId: true,
        percentValue: true,
      },
    })
    if (!activeMappings.length) return { activeMappings }

    const snapshotsCreationData: Prisma.SnapshotProductMappingCreateManyArgs['data'] =
      activeMappings.map((m) => {
        return {
          productId: m.productId,
          productName: m.productName,
          percentValue: m.percentValue,
          resourceDataId: m.resourceDataId,
          date: moment.utc().startOf('day').toDate(),
        }
      })

    try {
      await this.prisma.connectMasterDB().$transaction(
        snapshotsCreationData.map((snapshot) =>
          this.prisma.snapshotProductMapping.upsert({
            where: {
              productId_resourceDataId_date: {
                productId: snapshot.productId,
                resourceDataId: snapshot.resourceDataId,
                date: snapshot.date,
              },
            },
            create: snapshot,
            update: {
              percentValue: snapshot.percentValue,
            },
          }),
        ),
      )
    } catch (error) {
      this.logger.error(error.message, error.stack)
      throw error
    }
    return { activeMappings }
  }

  public async snapshotProductNamespaceMappingDaily() {
    const activeMappings = await this.prisma.productNamespaceMapping.findMany({
      where: {
        isDeleted: false,
      },
      select: {
        id: true,
        productId: true,
        namespaceId: true,
        percentValue: true,
      },
    })
    if (!activeMappings.length) return { activeMappings }

    const snapshotsCreationData: Prisma.SnapshotProductNamespaceMappingCreateManyArgs['data'] =
      activeMappings.map((m) => {
        return {
          productId: m.productId,
          percentValue: m.percentValue,
          namespaceId: m.namespaceId,
          date: moment.utc().startOf('day').toDate(),
        }
      })

    try {
      await this.prisma.snapshotProductNamespaceMapping.createMany({
        data: snapshotsCreationData,
        skipDuplicates: true,
      })
    } catch (error) {
      this.logger.error(error.message, error.stack)
      throw error
    }
    return { activeMappings }
  }

  public async snapshotProductPodMappingDaily() {
    const activeMappings = await this.prisma.productPodMapping.findMany({
      where: {
        isDeleted: false,
      },
      select: {
        id: true,
        productId: true,
        podId: true,
        percentValue: true,
      },
    })
    if (!activeMappings.length) return { activeMappings }

    const snapshotsCreationData: Prisma.SnapshotProductPodMappingCreateManyArgs['data'] =
      activeMappings.map((m) => {
        return {
          productId: m.productId,
          percentValue: m.percentValue,
          podId: m.podId,
          date: moment.utc().startOf('day').toDate(),
        }
      })

    try {
      await this.prisma.snapshotProductPodMapping.createMany({
        data: snapshotsCreationData,
        skipDuplicates: true,
      })
    } catch (error) {
      this.logger.error(error.message, error.stack)
      throw error
    }
    return { activeMappings }
  }
}
