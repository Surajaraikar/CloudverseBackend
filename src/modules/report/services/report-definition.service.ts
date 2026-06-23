import _ from 'lodash'
import moment from 'moment'
import {
  Logger,
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common'
import {
  Prisma,
  ReportDefinition,
  ReportCategoryType,
  ReportDefinitionFilterType,
  ReportDefinitionConditionOperator,
} from '@prisma/client'

import { Time, ObjectUtils, UserUtils } from '@utils'
import { PrismaService } from '@modules/prisma/prisma.service'
import { HelperService } from '@modules/helper/helper.service'
import { ModelNameEnum } from '@common/enums/model-name.enum'
import { ReportStatus } from '@common/enums/report-status.enum'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ReportJobSchedulerService } from './report-job-scheduler.service'
import { ReportUtils } from '../utils/report.utils'
import { validateFrequencyTimingInput } from '../utils/validation.utils'
import {
  FindManyReportDefinitionDto,
  ReportDefinitionOrderByInput,
} from '../entities/find-many-report-definition.entity'
import { ReportDefinitionEntity } from '../entities/report-definition.entity'
import { PaginatedReportDefinition } from '../entities/paginated-report-definition.entity'
import { ReportDefinitionFilterDto } from '../dto/report-definition-filter.dto'
import { DisplayReportCategoryEnum } from '../enums/display-report-category.enum'
import { ReportDefinitionFrequencyInput } from '../entities/report-definition-frequency.inputs'
import { CreateReportDefinitionInput } from '../entities/create-report-definition.inputs'
import { UpdateReportDefinitionInput } from '../entities/update-report-definition.inputs'

@Injectable()
export class ReportDefinitionService {
  private logger = new Logger(this.constructor.name)
  constructor(
    private readonly prisma: PrismaService,
    private readonly helperService: HelperService,
    private readonly reportJobSchedulerService: ReportJobSchedulerService,
  ) {}

  public async createReportDefinition(
    user: CurrentUserInterface,
    dto: CreateReportDefinitionInput,
  ) {
    const reportDefinition = await this.prisma.connectMasterDB().$transaction(
      async (tx) => {
        let {
          frequency: { timing: freqTm },
        } = dto
        const {
          frequency: { value: freqVal },
          expiryDate,
        } = dto

        try {
          freqTm = await validateFrequencyTimingInput(dto.frequency)
        } catch (error) {
          throw new BadRequestException(error.message)
        }

        const createInput: Prisma.ReportDefinitionCreateInput = {
          ..._.pick(dto, [
            'name',
            'description',
            'granularity',
            'category',
            'type',
            'emails',
            'aggregatedBy',
          ]),
          expiryDate: moment(expiryDate).isValid()
            ? moment.utc(expiryDate).endOf('date').toDate()
            : undefined,
          frequency: {
            value: freqVal,
            timing: { ...freqTm },
          },
          orgId: user.orgId,
          createdBy: user.id,
        }

        const report = await tx.reportDefinition.create({
          data: createInput,
        })

        const scopeFiltersCreationData: Prisma.ReportDefinitionScopeFilterCreateManyArgs['data'] =
          dto.scope.filters.map((scope) => ({
            ...scope,
            reportId: report.id,
          }))
        await tx.reportDefinitionScopeFilter.createMany({
          data: scopeFiltersCreationData,
        })

        // 1. Create schedule job for report definition
        const schedule = await this.reportJobSchedulerService.createSchedule({
          reportId: report.id,
          reportName: report.name,
          orgId: user.orgId,
          orgName: user.orgName,
          username: user.id.toString(),
          frequency:
            report.frequency as unknown as ReportDefinitionFrequencyInput,
        })

        // 2. Update report definition scheduleJobId
        await tx.reportDefinition.update({
          where: {
            id: report.id,
          },
          data: {
            scheduleJobId: schedule.id,
          },
        })

        this.logger.log(
          `[SUCCESS] Create schedule job for Report: ${JSON.stringify(
            report.name,
          )}`,
        )

        return report
      },
      {
        timeout: 10000,
      },
    )

    return reportDefinition
  }

  /**
   * The function `updateReportDefinition` updates a report definition in a database, including its scope
   * filters (it remove the old scope filters and create the new), and also updates the schedule if the granularity has changed.
   * @param {CurrentUserInterface} user - The `user` parameter is an object that represents the current
   * user. It should implement the `CurrentUserInterface` interface.
   * @param {UpdateReportDefinitionInput} dto - The `dto` parameter is an object that contains the input
   * data for updating a report definition. It includes the following properties:
   * @returns a Promise that resolves to a ReportDefinition object being updated.
   */
  async updateReportDefinition(
    user: CurrentUserInterface,
    dto: UpdateReportDefinitionInput,
  ): Promise<ReportDefinition> {
    const { id, scope, expiryDate, frequency, ...updateInput } = dto
    const reportDefinition = await this.prisma.reportDefinition.findFirst({
      where: {
        id,
        orgId: user.orgId,
        isDeleted: false,
      },
    })
    if (!reportDefinition) {
      throw new Error('Report definition not found')
    }

    // update report definition
    const frequencyInput = {
      value: frequency.value,
      timing: frequency.timing,
    }
    // validate frequency timing
    try {
      frequencyInput.timing = await validateFrequencyTimingInput(dto.frequency)
    } catch (error) {
      throw new BadRequestException(error.message)
    }

    const updatedRpDef = await this.prisma.connectMasterDB().$transaction(
      async (tx) => {
        this.logger.log(
          `[Report: ${reportDefinition.id}] remove all scope filters`,
        )
        // remove all scope filters
        await tx.reportDefinitionScopeFilter.deleteMany({
          where: {
            reportId: id,
          },
        })

        this.logger.log(
          `[Report: ${reportDefinition.id}] update report definition & create scope filters`,
        )
        const updated = await tx.reportDefinition.update({
          where: {
            id,
          },
          data: {
            ...updateInput,
            frequency: {
              ...frequencyInput,
              timing:
                frequencyInput.timing as unknown as Prisma.InputJsonObject,
            },
            expiryDate: moment(expiryDate).isValid()
              ? moment.utc(expiryDate).endOf('date').toDate()
              : undefined,
            ReportDefinitionScopeFilter: {
              createMany: {
                data: scope?.filters,
              },
            },
            updatedBy: user.id,
          },
        })

        return updated
      },
      {
        timeout: 10000,
      },
    )

    this.logger.log(
      `[Report: ${reportDefinition.id}] update report schedule job to next schedule`,
    )
    await this.reportJobSchedulerService.updateSchedule({
      report: updatedRpDef,
    })
    // ? Check frequency.timing if next schedule can happen or not, then update the schedule status to the corresponding status ACTIVE/INACTIVE
    const nextScheduleDate: moment.Moment =
      ReportUtils.calculateNextScheduleDateFromNow(
        updatedRpDef.frequency as unknown as ReportDefinitionFrequencyInput,
      )
    const willExpireBeforeNextSchedule = ReportUtils.isReportExpired(
      updatedRpDef.expiryDate,
      nextScheduleDate.toDate(),
    )
    await this.reportJobSchedulerService.updateScheduleStatus({
      report: updatedRpDef,
      status: willExpireBeforeNextSchedule ? 'INACTIVE' : 'ACTIVE',
    })

    return updatedRpDef
  }

  public async deleteReportDefinitions(
    orgId: number,
    ids: number[],
  ): Promise<Pick<ReportDefinitionEntity, 'id' | 'isDeleted'>[]> {
    const results: Pick<ReportDefinitionEntity, 'id' | 'isDeleted'>[] = []

    await this.prisma.connectMasterDB().$transaction(async (tx) => {
      for (const id of ids) {
        const reportDefinition = await tx.reportDefinition.findFirst({
          where: {
            id,
            orgId,
            isDeleted: false,
          },
        })
        if (!reportDefinition) {
          throw new BadRequestException('Schedule report was not found')
        }

        // De-activate schedule job
        try {
          await this.reportJobSchedulerService.updateScheduleStatus({
            report: reportDefinition,
            status: 'INACTIVE',
          })
        } catch (error) {
          this.logger.error(
            {
              describe: 'deleteReportDefinitions',
              orgId,
              error: `De-activate schedule job failed: ${error.message}`,
            },
            error.stack,
          )
          throw new InternalServerErrorException(
            'Failed to delete schedule report',
          )
        }

        const updated = await tx.reportDefinition.update({
          where: {
            id,
          },
          data: {
            isDeleted: true,
          },
        })

        results.push({
          id: updated.id,
          isDeleted: updated.isDeleted,
        })
      }
    })

    return results
  }

  public async getReportDefinition(
    orgId: number,
    id: number,
  ): Promise<
    Omit<ReportDefinition, 'frequency'> & {
      frequency: ReportDefinitionFrequencyInput
      scope: {
        values: Prisma.JsonValue
        type: ReportDefinitionFilterType
        order: number
        operator: ReportDefinitionConditionOperator
      }[]
    }
  > {
    try {
      const reportDefinition = await this.prisma.reportDefinition.findFirst({
        where: {
          id,
          orgId,
        },
        include: {
          ReportDefinitionScopeFilter: {
            select: {
              order: true,
              type: true,
              operator: true,
              values: true,
            },
          },
        },
      })
      if (!reportDefinition) {
        throw new NotFoundException('Report not found')
      }

      return {
        ...reportDefinition,
        frequency:
          reportDefinition.frequency as unknown as ReportDefinitionFrequencyInput,
        scope: reportDefinition.ReportDefinitionScopeFilter,
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      this.logger.error(
        `Error when get report definition: ${error?.message}`,
        error.stack,
      )
      throw new InternalServerErrorException('Something went wrong')
    }
  }

  public async getListReportDefinitions(
    user: CurrentUserInterface,
    query: FindManyReportDefinitionDto,
  ): Promise<PaginatedReportDefinition> {
    const { skip = 0, take = 10, filter, orderBy } = query
    const where: Prisma.ReportDefinitionWhereInput = {
      AND: [
        {
          isDeleted: false,
          orgId: user.orgId,
        },
        ...this.buildReportDefinitionFilterQuery(filter),
      ],
    }
    const include: Prisma.ReportDefinitionInclude = {
      reportInstances: {
        orderBy: {
          createdAt: OrderDirection.desc,
        },
        select: {
          createdAt: true,
        },
        skip: 0,
        take: 1,
      },
      ReportDefinitionScopeFilter: {
        select: {
          type: true,
        },
      },
    }
    const customOrderBy = this.buildReportInstanceOrderByQuery(orderBy)

    try {
      const nodes = await this.prisma.reportDefinition.findMany({
        skip,
        take,
        where,
        include,
        orderBy: customOrderBy,
      })

      nodes.map((node: any) => {
        // node.ReportDefinitionScopeFilter[0] because we only have 1 scope filter for the Perspective report
        // reportType use for display perspective report -> recognize customer or product
        node.displayCategory = this.getDisplayReportCategory(
          node.category,
          node.ReportDefinitionScopeFilter[0]?.type,
        )
      })

      try {
        await UserUtils.mapUserInfo(user, nodes)
      } catch {
        this.logger.warn(`Error when map user info, orgId: ${user.orgId}`)
      }
      return await this.helperService.paginated<PaginatedReportDefinition>(
        ModelNameEnum.reportDefinition,
        where,
        nodes,
        skip,
        take,
      )
    } catch (error) {
      this.logger.error(`Error when get list report definition: ${error}`)
    }
  }

  // --------------------- privates ---------------------
  private getDisplayReportCategory(
    category: ReportCategoryType,
    reportType,
  ): DisplayReportCategoryEnum | ReportCategoryType {
    switch (category) {
      case ReportCategoryType.NEW_ASSETS:
        return DisplayReportCategoryEnum.NEW_ASSET
      case ReportCategoryType.UNTAGGED_ASSETS:
        return DisplayReportCategoryEnum.UNTAGGED_ASSET
      case ReportCategoryType.UPTIME_ASSETS:
        return DisplayReportCategoryEnum.UPTIME_REPORT
      case ReportCategoryType.COST_REPORT:
        return DisplayReportCategoryEnum.COST_REPORT
      case ReportCategoryType.PERSPECTIVE:
        if (reportType === ReportDefinitionFilterType.CUSTOMER) {
          return DisplayReportCategoryEnum.CUSTOMER_PERSPECTIVE
        }

        if (reportType === ReportDefinitionFilterType.PRODUCT) {
          return DisplayReportCategoryEnum.PRODUCT_PERSPECTIVE
        }
        return category
      default:
        return category
    }
  }

  private buildReportDefinitionFilterQuery(
    filter: ReportDefinitionFilterDto,
  ): any[] {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search': {
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                ],
                // TODO: fix this with created by
              }
            }
            case 'category': {
              return {
                category: {
                  in: filter[key],
                },
              }
            }
            case 'createdOn': {
              return Time.getCreatedAtQuery(filter[key])
            }
            case 'granularity': {
              return {
                granularity: {
                  in: filter[key],
                },
              }
            }
            case 'status': {
              const dateRangeQuery: Prisma.ReportDefinitionFindManyArgs['where'][] =
                []
              for (const status of filter[key]) {
                switch (status) {
                  case ReportStatus.EXPIRED: {
                    const beginOfToday = moment.utc().startOf('day').toDate()
                    dateRangeQuery.push({
                      expiryDate: {
                        lt: beginOfToday,
                      },
                    })
                    break
                  }
                  case ReportStatus.ACTIVE: {
                    const endOfToday = moment.utc().endOf('day').toDate()
                    dateRangeQuery.push({
                      OR: [
                        {
                          expiryDate: {
                            gt: endOfToday,
                          },
                        },
                        {
                          expiryDate: {
                            equals: null,
                          },
                        },
                      ],
                    })
                    break
                  }
                  default:
                    break
                }
              }

              const query = {
                OR: dateRangeQuery,
              }

              return query
            }
          }
        })
  }
  private buildReportInstanceOrderByQuery(
    orderBy: ReportDefinitionOrderByInput,
  ): Array<Prisma.ReportDefinitionOrderByWithRelationInput> {
    const orderByQuery: Array<Prisma.ReportDefinitionOrderByWithRelationInput> =
      []
    if (ObjectUtils.isEmpty(orderBy)) {
      return [
        {
          // Default sort by created At
          createdAt: OrderDirection.desc,
        },
      ]
    }
    for (const key of Object.keys(orderBy)) {
      const value = orderBy[key]
      switch (key) {
        case 'name': {
          orderByQuery.push({
            name: value,
          })
          break
        }
        case 'category': {
          orderByQuery.push({
            category: value,
          })
          break
        }
        case 'createdAt': {
          orderByQuery.push({
            createdAt: value,
          })
          break
        }
        case 'lastRun': {
          orderByQuery.push({
            lastRun: value,
          })
          break
        }
        case 'type': {
          orderByQuery.push({
            type: value,
          })
          break
        }
        case 'granularity': {
          orderByQuery.push({
            granularity: value,
          })
          break
        }
      }
    }

    return orderByQuery
  }
}
