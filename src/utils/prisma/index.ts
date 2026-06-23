import { ResourceTypeEnum } from './../../common/enums/resource-types.enum'
import { TagType } from '../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { CustomOrderByType } from '../../common/types/custom-order-by'
import { FilterType } from '../../common/types/filter'
import { BadRequestException, Logger } from '@nestjs/common'
import moment from 'moment'
import { ScopeFilterDto } from '../../common/dtos/scope-filter.dto'
import { ScopeOperatorEnum } from '../../common/enums/scope-operator.enum'
import { ScopeTypeEnum } from '../../common/enums/scope-type.enum'
import ObjectUtils from '../object.utils'
import { DescribePodsFitlerType } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-pods.args'
import { DescribeNamespacesFilterType } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-namespaces.args'
import { ClusterPodFilterStatus } from '@common/enums/container-enums/container-pod-filter-status.enum'
import PlatformIAMUtils from '../platform-iam.utils'
import { PerspectiveType, Prisma } from '@prisma/client'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { ScopePerspectiveHierarchyTypeEnum } from '@common/enums/scope-perspective-hierarchy-type.enum'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import validatorJs from 'validator'
import IntegrationUtils from '@utils/integration.utils'
import { DateRange } from '../../common/entities/date-range.entity'
import {
  buildFilterQueryFromPrecondition as externalBuildFilterQueryFromPrecondition,
  buildLineItemFilterQueryFromPrecondition as externalBuildLineItemFilterQueryFromPrecondition,
  buildPreConditionForDataFilter as externalBuildPreConditionForDataFilter,
  isSelectAllCondition as externalIsSelectAllCondition,
} from './condition.util'
import { PrismaService } from '@modules/prisma/prisma.service'

enum CustomOrderByKey {
  Name = 'name',
  Provider = 'provider',
  Region = 'region',
  Zone = 'zone',
  ResourceType = 'resourceType',
  ResourceState = 'resourceState',
  CreatedAt = 'createdAt',
  ResourceCreatedTime = 'resourceCreatedTime',
  AccruedCost = 'accruedCost',
  JobInfoIntegrationName = 'jobInfoIntegrationName',
}

const CustomOrderByKeyColumn = {
  [CustomOrderByKey.Name]: 'name',
  [CustomOrderByKey.Provider]: 'provider',
  [CustomOrderByKey.Region]: 'regionName',
  [CustomOrderByKey.Zone]: 'zoneId',
  [CustomOrderByKey.ResourceType]: 'resourceTypeLabel',
  [CustomOrderByKey.ResourceState]: 'resourceState',
  [CustomOrderByKey.CreatedAt]: 'createdAt',
  [CustomOrderByKey.ResourceCreatedTime]: 'resourceCreatedTime',
  [CustomOrderByKey.AccruedCost]: 'accruedCost',
  [CustomOrderByKey.JobInfoIntegrationName]: 'integrationName',
}

enum FilterKey {
  Search = 'search',
  Provider = 'provider',
  Region = 'region',
  Zone = 'zone',
  ResourceType = 'resourceType',
  Department = 'department',
  ResourceState = 'resourceState',
  Tag = 'tag',
  IntegrationId = 'integrationId',
  CreatedAt = 'createdAt',
  IntegrationStatus = 'integrationStatus',
  CreatedDateRange = 'createdDateRange',
  InstanceType = 'instanceType',
}

const FilterKeyColumn = {
  [FilterKey.Provider]: 'provider',
  [FilterKey.Region]: 'regionId',
  [FilterKey.Zone]: 'zoneId',
  [FilterKey.ResourceType]: 'resourceTypeName',
  [FilterKey.ResourceState]: 'resourceState',
  [FilterKey.IntegrationId]: 'integrationId',
}

function getCreatedAtQuery(date: Date) {
  const startOfDateMoment = moment(date).utc().startOf('day')
  const to = startOfDateMoment.toDate()
  const from = startOfDateMoment.subtract(24, 'hour').toDate()

  return {
    createdAt: {
      lt: to,
      gte: from,
    },
  }
}

namespace PrismaUtils {
  const logger = new Logger('PrismaUtils')

  export const buildFilterQueryFromPrecondition =
    externalBuildFilterQueryFromPrecondition
  export const buildLineItemFilterQueryFromPrecondition =
    externalBuildLineItemFilterQueryFromPrecondition
  export const buildPreConditionForDataFilter =
    externalBuildPreConditionForDataFilter
  export const isSelectAllCondition = externalIsSelectAllCondition

  export const buildFilterQuery = (filter: FilterType): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                  {
                    region: {
                      name: {
                        contains: filter[key],
                        mode: 'insensitive',
                      },
                    },
                  },
                  {
                    zoneId: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                  {
                    jobInfo: {
                      resourceType: {
                        name: {
                          contains: filter[key],
                          mode: 'insensitive',
                        },
                      },
                    },
                  },
                  {
                    tagMapping: {
                      some: {
                        tag: {
                          value: {
                            contains: filter[key],
                            mode: 'insensitive',
                          },
                          type: TagType.SERVICE_CATEGORY,
                        },
                      },
                    },
                  },
                ],
              }
            case 'provider':
              return {
                jobInfo: {
                  integration: {
                    provider: { in: filter[key] },
                  },
                },
              }

            case 'region':
              return { regionId: { in: filter[key] } }

            case 'zone':
              return { zoneId: { in: filter[key] } }

            case 'resourceType':
              return {
                jobInfo: {
                  resourceType: {
                    name: {
                      in: filter[key],
                    },
                  },
                },
              }

            case 'department':
              return {
                tagMapping: {
                  some: {
                    tag: {
                      OR: filter[key].map((d) => ({
                        value: {
                          startsWith: `node-${d}-`,
                        },
                      })),
                      type: TagType.SERVICE_CATEGORY,
                    },
                  },
                },
              }

            case 'resourceState':
              return { resourceState: { in: filter[key] } }

            case 'tag':
              return {
                tagMapping: {
                  some: {
                    tag: {
                      is: {
                        id: {
                          in: filter[key],
                        },
                      },
                    },
                  },
                },
              }
            case 'integrationId':
              return {
                jobInfo: {
                  integration: {
                    id: { in: filter[key] },
                  },
                },
              }

            case 'createdAt':
              return getCreatedAtQuery(filter[key])

            default:
              return {}
          }
        })
  }

  export const buildIntegrationFilterQuery = (filter: FilterType): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                name: {
                  contains: filter[key],
                  mode: 'insensitive',
                },
              }

            case 'provider':
              return {
                provider: { in: filter[key] },
              }

            case 'integrationStatus':
              return { status: { in: filter[key] } }

            case 'createdDateRange':
              return {
                createdAt: {
                  gte: new Date(filter[key][0]),
                  lte: new Date(filter[key][1]),
                },
              }

            default:
              return {}
          }
        })
  }

  export const buildIntegrationQuery = (
    type: 'findOneToDelete' | 'findOneToUpdate',
    options?: any,
  ): any => {
    switch (type) {
      case 'findOneToDelete': {
        const { id, orgId } = options
        return {
          where: {
            id: { equals: id },
            orgId: { equals: orgId },
            isDeleted: { equals: false },
          },
        }
      }

      case 'findOneToUpdate': {
        const { id, orgId } = options
        return {
          where: {
            id: { equals: id },
            orgId: { equals: orgId },
            isDeleted: { equals: false },
          },
        }
      }

      default:
        return {}
    }
  }

  export const buildOrderByQuery = (
    customOrderBy: CustomOrderByType,
  ): any[] => {
    if (ObjectUtils.isEmpty(customOrderBy)) {
      return [
        {
          // Default sort by accruedCost
          accruedCost: { sort: 'desc', nulls: 'last' },
          // resourceCreatedTime: { sort: 'desc', nulls: 'last' },
        },
      ]
    }
    const orderByArr = []
    Object.keys(customOrderBy).forEach((key) => {
      const val = customOrderBy[key]
      switch (key) {
        case 'name': {
          orderByArr.push({
            name: val,
          })
          break
        }

        case 'provider': {
          orderByArr.push({
            jobInfo: {
              integration: {
                provider: val,
              },
            },
          })
          break
        }

        case 'region': {
          orderByArr.push({
            region: {
              name: val,
            },
          })
          orderByArr.push({
            region: {
              city: val,
            },
          })
          break
        }

        case 'zone': {
          orderByArr.push({
            zoneId: val,
          })
          break
        }

        case 'resourceType': {
          orderByArr.push({
            jobInfo: {
              resourceType: {
                label: val,
              },
            },
          })
          break
        }

        case 'resourceState': {
          orderByArr.push({
            resourceState: val,
          })
          break
        }

        case 'createdAt': {
          orderByArr.push({
            createdAt: val,
          })
          break
        }

        case 'resourceCreatedTime': {
          orderByArr.push({
            resourceCreatedTime: { sort: val, nulls: 'last' },
          })
          break
        }

        case 'accruedCost': {
          orderByArr.push({
            accruedCost:
              val === 'desc'
                ? {
                    sort: val,
                    nulls: 'last',
                  }
                : {
                    sort: val,
                    nulls: 'first',
                  },
          })
          break
        }

        case 'jobInfoIntegrationName': {
          orderByArr.push({
            jobInfo: {
              integration: {
                name: val,
              },
            },
          })
        }
      }
    })

    return orderByArr
  }

  export const convertRawOperatorToPrismaOperator = (
    operator: ScopeOperatorEnum,
  ): string => {
    switch (operator) {
      case ScopeOperatorEnum.IS:
        return 'in'

      case ScopeOperatorEnum.IS_NOT:
        return 'notIn'

      default:
        return ''
    }
  }

  export const buildCostAndUsageFilterRawQuery = (
    columnName: string,
    operation: ScopeOperatorEnum,
    value: any[],
    isInsensitive?: boolean,
    hasAlias?: boolean,
  ): string => {
    switch (operation) {
      case ScopeOperatorEnum.IS_IN:
      case ScopeOperatorEnum.IS: {
        if (value && value.length === 0) {
          return `TRUE`
        }
        // If value is string, wrap it with single quote
        if (typeof value[0] === 'string') {
          if (isInsensitive) {
            return `LOWER(${
              hasAlias ? `pcau."${columnName}"` : `"${columnName}"`
            }) IN ('${value.map((item) => item.toLowerCase()).join("', '")}')`
          }
          return `${
            hasAlias ? `pcau."${columnName}"` : `"${columnName}"`
          } IN ('${value.join("', '")}')`
        }
        return `${
          hasAlias ? `pcau."${columnName}"` : `"${columnName}"`
        } IN (${value.join(', ')})`
      }

      case ScopeOperatorEnum.IS_NOT: {
        // If value is string, wrap it with single quote
        if (typeof value[0] === 'string') {
          if (isInsensitive) {
            return `LOWER("${columnName}") NOT IN ('${value
              .map((item) => item.toLowerCase())
              .join("', '")}')`
          }
        }
        return `${
          hasAlias ? `pcau."${columnName}"` : `"${columnName}"`
        } NOT IN (${value.join(', ')})`
      }

      case ScopeOperatorEnum.CONTAINS: {
        if (value && value.length > 0) {
          return `${
            hasAlias ? `pcau."${columnName}"` : `"${columnName}"`
          } ILIKE '%${value[0]}%'`
        }
        return `TRUE`
      }

      default:
        return `TRUE`
    }
  }

  export const buildRawQueryPeriodFilter = (
    column: string,
    dateRange: DateRange,
  ): string => {
    return `${column} >= '${dateRange.from}' AND ${column} <= '${dateRange.to}'`
  }

  export const buildScopeFilterQueryForContainer = (
    filters: ScopeFilterDto[],
    orgId: number,
  ): any[] => {
    const queries = []

    filters?.forEach((scope) => {
      const { type, operator, values } = scope

      switch (type) {
        case ScopeTypeEnum.TAG: {
          switch (operator) {
            case ScopeOperatorEnum.IS: {
              return queries.push({
                labelMapping: {
                  some: {
                    tag: {
                      isDeleted: false,
                      orgId,
                      OR: values.map((t: any) => ({
                        id: t,
                      })),
                    },
                  },
                },
              })
            }

            case ScopeOperatorEnum.IS_NOT: {
              return queries.push({
                labelMapping: {
                  some: {
                    tag: {
                      isDeleted: false,
                      orgId,
                      AND: values.map((t: any) => ({
                        id: {
                          not: t,
                        },
                      })),
                    },
                  },
                },
              })
            }

            default: {
              return
            }
          }
        }

        default: {
          return
        }
      }
    })

    return queries.length ? queries : [{ id: 0 }]
  }

  export const buildFilterQueryForContainerCluster = (
    filter: FilterType,
  ): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                ],
              }
            case 'provider':
              return {
                jobInfo: {
                  integration: {
                    provider: { in: filter[key] },
                  },
                },
              }

            case 'resourceState':
              return { resourceState: { in: filter[key] } }

            default:
              return {}
          }
        })
  }

  export const buildFilterQueryForContainerNode = (
    filter: FilterType,
  ): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                  {
                    container: {
                      name: { contains: filter[key], mode: 'insensitive' },
                    },
                  },
                ],
              }
            case 'resourceType': {
              return {
                resourceType: {
                  name: Array.isArray(filter[key])
                    ? {
                        in: filter[key],
                      }
                    : undefined,
                },
              }
            }
            case 'provider':
              return {
                container: {
                  resourceData: {
                    jobInfo: {
                      integration: {
                        provider: { in: filter[key] },
                      },
                    },
                  },
                },
              }

            case 'instanceType': {
              return {
                instanceType: filter[key]?.length
                  ? {
                      in: filter[key],
                    }
                  : undefined,
              }
            }

            default:
              return {}
          }
        })
  }

  export const buildFilterQueryForContainerPod = (
    filter: DescribePodsFitlerType,
  ): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                  {
                    containerNode: {
                      name: { contains: filter[key], mode: 'insensitive' },
                      container: {
                        name: { contains: filter[key], mode: 'insensitive' },
                      },
                    },
                  },
                  {
                    containerNamespace: {
                      name: { contains: filter[key], mode: 'insensitive' },
                    },
                  },
                ],
              }
            case 'provider':
              return {
                containerNode: {
                  container: {
                    resourceData: {
                      jobInfo: {
                        integration: {
                          provider: { in: filter[key] },
                        },
                      },
                    },
                  },
                },
              }
            case 'status': {
              return {
                isScheduled: {
                  equals:
                    filter[key]?.length === 1
                      ? filter[key]?.includes(ClusterPodFilterStatus.SCHEDULED)
                      : undefined,
                },
              }
            }
            default:
              return {}
          }
        })
  }

  export const buildFilterQueryForContainerNamespace = (
    filter: DescribeNamespacesFilterType,
  ): any[] => {
    return !filter
      ? []
      : Object.keys(filter).map((key) => {
          switch (key) {
            case 'search':
              return {
                OR: [
                  {
                    name: {
                      contains: filter[key],
                      mode: 'insensitive',
                    },
                  },
                  {
                    container: {
                      name: { contains: filter[key], mode: 'insensitive' },
                    },
                  },
                ],
              }
            case 'provider':
              return {
                container: {
                  resourceData: {
                    jobInfo: {
                      integration: {
                        provider: { in: filter[key] },
                      },
                    },
                  },
                },
              }
            case 'resourceState': {
              return {
                resourceState: {
                  in: filter[key],
                },
              }
            }
            default:
              return {}
          }
        })
  }

  export const buildOnlyTagFilterQuery = (
    filters: ScopeFilterDto[],
  ): Prisma.ResourceDataWhereInput[] | [] => {
    return !filters
      ? []
      : filters.map((scope) => {
          const { type, operator, values } = scope

          switch (type) {
            case ScopeTypeEnum.TAG: {
              const tagIds = (values as number[]).filter(
                (v) => v !== UNTAGGED_VALUE,
              ) // id can't < 1
              switch (operator) {
                case ScopeOperatorEnum.IS: {
                  return {
                    OR: [
                      {
                        tagMapping: {
                          some: {
                            tagId: {
                              in: tagIds,
                            },
                          },
                        },
                      },
                    ],
                  }
                }
                case ScopeOperatorEnum.IS_NOT: {
                  return {
                    tagMapping: {
                      none: {
                        tagId: {
                          in: tagIds,
                        },
                      },
                    },
                  }
                }
                default: {
                  return {}
                }
              }
            }
            default:
              return {}
          }
        })
  }

  export const buildScopeFilterQuery = async (
    filters: ScopeFilterDto[],
    orgId: number,
    prisma: PrismaService,
    isDisableTagFilter?: boolean, // this is used for perspective with untagged query
    tagType?: string[],
  ): Promise<any[]> => {
    return !filters
      ? []
      : await Promise.all(
          filters.map(async (scope) => {
            const { type, operator, values } = scope
            const prismaOperator = convertRawOperatorToPrismaOperator(operator)

            switch (type) {
              case ScopeTypeEnum.ACCOUNT: {
                return {
                  jobInfo: {
                    integrationId: {
                      [prismaOperator]: values?.map((i) =>
                        Number.parseInt(i, 10),
                      ),
                    },
                  },
                }
              }

              case ScopeTypeEnum.PRODUCT: {
                let productIds = values.map((i) => Number.parseInt(i))
                if (isSelectAllCondition(values)) {
                  logger.log(`type: ${JSON.stringify(type)}`)
                  productIds = await PlatformIAMUtils.getActiveProductIds(
                    orgId,
                    PerspectiveType.PRODUCT,
                  )
                  logger.log(`productIds: ${JSON.stringify(productIds)}`)
                }
                return {
                  productMapping: {
                    some: {
                      productId: {
                        [prismaOperator]: productIds,
                      },
                      perspectiveType: type,
                    },
                  },
                }
              }
              case ScopeTypeEnum.CUSTOMER: {
                let customerIds = values.map((i) => Number.parseInt(i))
                if (isSelectAllCondition(values)) {
                  logger.log(`type: ${JSON.stringify(type)}`)
                  customerIds = await PlatformIAMUtils.getActiveProductIds(
                    orgId,
                    PerspectiveType.CUSTOMER,
                  )
                  logger.log(`customerIds: ${JSON.stringify(customerIds)}`)
                }
                return {
                  productMapping: {
                    some: {
                      productId: {
                        [prismaOperator]: customerIds,
                      },
                      perspectiveType: type,
                    },
                  },
                }
              }

              case ScopeTypeEnum.ASSET: {
                return {
                  id: {
                    [prismaOperator]: values,
                  },
                }
              }

              case ScopeTypeEnum.AZ: {
                return {
                  zoneId: {
                    [prismaOperator]: values,
                  },
                }
              }

              case ScopeTypeEnum.CATEGORY: {
                return {
                  jobInfo: {
                    resourceType: {
                      name: {
                        [prismaOperator]: values.map(
                          (i) => ResourceTypeEnum[i],
                        ),
                      },
                    },
                  },
                }
              }

              case ScopeTypeEnum.DEPARTMENT: {
                switch (operator) {
                  case ScopeOperatorEnum.IS: {
                    return {
                      tagMapping: {
                        some: {
                          tag: {
                            OR: values.map((d) => ({
                              value: {
                                startsWith: `node-${d}-`,
                              },
                            })),
                            type: TagType.SERVICE_CATEGORY,
                          },
                        },
                      },
                    }
                  }
                  case ScopeOperatorEnum.IS_NOT: {
                    return {
                      tagMapping: {
                        some: {
                          tag: {
                            AND: values.map((d) => ({
                              value: {
                                not: {
                                  startsWith: `node-${d}-`,
                                },
                              },
                            })),
                            type: TagType.SERVICE_CATEGORY,
                          },
                        },
                      },
                    }
                  }
                  default: {
                    return {}
                  }
                }
              }

              case ScopeTypeEnum.PROVIDER: {
                return {
                  jobInfo: {
                    integration: {
                      provider: {
                        [prismaOperator]: values,
                      },
                    },
                  },
                }
              }

              case ScopeTypeEnum.REGION: {
                return {
                  regionId: {
                    [prismaOperator]: values,
                  },
                }
              }

              case ScopeTypeEnum.TENANT: {
                return {
                  jobInfo: {
                    integration: {
                      orgId: {
                        ...IntegrationUtils.getPrismaOrgIdQueryInputWithOperator(
                          values.map((i) => Number.parseInt(i, 10)),
                          prismaOperator,
                        ),
                      },
                    },
                  },
                }
              }

              case ScopeTypeEnum.TAG: {
                if (isDisableTagFilter) {
                  return {}
                }
                const tagKeyValue = await prisma.tag.findMany({
                  select: {
                    key: true,
                    value: true,
                  },
                  where: {
                    orgId: orgId,
                    id: {
                      in: values as number[],
                    },
                  },
                })
                const tagKeys = tagKeyValue.map((t) => t.key)
                const tagValues = tagKeyValue.map((t) => t.value)

                // Used for create perspective flow it will include both auto discovery and user define
                if (!tagType) {
                  tagType = [TagType.AUTO_DISCOVERY, TagType.USER_DEFINE]
                }

                const tags = await prisma.tag.findMany({
                  select: {
                    id: true,
                  },
                  where: {
                    orgId: orgId,
                    type: {
                      in: tagType as TagType[],
                    },
                    key: {
                      in: tagKeys,
                    },
                    value: {
                      in: tagValues,
                    },
                  },
                })

                switch (operator) {
                  case ScopeOperatorEnum.IS: {
                    return {
                      tagMapping: {
                        some: {
                          tag: {
                            OR: tags.map((t) => ({
                              id: t.id,
                            })),
                          },
                        },
                      },
                    }
                  }
                  case ScopeOperatorEnum.IS_NOT: {
                    return {
                      tagMapping: {
                        some: {
                          tag: {
                            AND: tags.map((t) => ({
                              id: {
                                not: t.id,
                              },
                            })),
                          },
                        },
                      },
                    }
                  }
                  default: {
                    return {}
                  }
                }
              }

              // same logic as ACCOUNT
              case ScopeTypeEnum.ACCOUNT_TAG: {
                return {
                  jobInfo: {
                    integrationId: {
                      ...IntegrationUtils.getPrismaOrgIdQueryInputWithOperator(
                        values?.map((i) => Number.parseInt(i, 10)),
                        prismaOperator,
                      ),
                    },
                  },
                }
              }

              case ScopeTypeEnum.PERSPECTIVE_HIERARCHY: {
                const splitedValue = values[0].toString().split('#')
                const hierarchyId = Number.parseInt(splitedValue[0])
                const hierarchyType = splitedValue[1]
                let productIds = [hierarchyId]
                if (
                  hierarchyType !== ScopePerspectiveHierarchyTypeEnum.ENTITY
                ) {
                  productIds =
                    await PlatformIAMUtils.getActiveProductIdsByHierarchy(
                      orgId,
                      hierarchyId,
                    )
                }
                return {
                  productMapping: {
                    some: {
                      productId: {
                        [prismaOperator]: productIds,
                      },
                    },
                  },
                }
              }

              case ScopeTypeEnum.RESOURCE_GROUP: {
                return {
                  resourceGroupId: { [prismaOperator]: values },
                }
              }

              default:
                return {}
            }
          }),
        )
  }

  export const buildCostDailyFilter = (
    frequency: string,
    date: Date = new Date(),
    timeDelta = 0,
  ) => {
    // CAUTION: Hour, minutes will not included in this yet. Only YYYY-MM-DD works.
    let startDate: moment.Moment
    let endDate: moment.Moment
    switch (frequency.toLowerCase()) {
      case 'daily':
        startDate = moment(date)
          .utc()
          .add(timeDelta - 1, 'days')
          .startOf('day')

        endDate = moment(date)
          .utc()
          .add(timeDelta - 1, 'days')
          .endOf('day')
        break

      case 'weekly':
        startDate = moment(date).utc().add(timeDelta, 'weeks').startOf('week')
        endDate = moment(date).utc().add(timeDelta, 'weeks').endOf('week')
        break

      case 'monthly':
        startDate = moment(date).utc().add(timeDelta, 'months').startOf('month')
        endDate = moment(date).utc().add(timeDelta, 'months').endOf('month')
        break

      case 'quarterly':
        startDate = moment(date)
          .utc()
          .add(timeDelta, 'quarters')
          .startOf('quarter')

        endDate = moment(date).utc().add(timeDelta, 'quarters').endOf('quarter')
        break

      case 'yearly':
        startDate = moment(date).utc().add(timeDelta, 'years').startOf('year')
        endDate = moment(date).utc().add(timeDelta, 'years').endOf('year')
        break

      default:
        throw new BadRequestException('Invalid frequency')
    }
    const key = ['monthly', 'yearly'].includes(frequency.toLowerCase())
      ? 'date'
      : 'startDate'
    return {
      [key]: {
        gte: startDate.toDate(),
        lte: endDate.toDate(),
      },
    }
  }

  export const getPrismaModelByFrequency = (frequency: string): string => {
    switch (frequency.toLowerCase()) {
      case 'daily':
        return 'costDaily'
      case 'weekly':
        return 'costWeekly'
      case 'monthly':
        return 'costMonthly'
      case 'quarterly':
        return 'costQuarterly'
      case 'yearly':
        return 'costMonthly'
      default:
        throw new BadRequestException('Invalid frequency')
    }
  }

  export const converPrismaSQLToQueryRaw = (prismaSql: Prisma.Sql): string => {
    if (prismaSql) {
      const { text, values, strings } = prismaSql
      let output = text
      for (let i = 0; i < strings.length; i++) {
        output = output.replace(`$${i + 1}`, String(values[i] ?? ''))
      }
      return output
    }

    return ''
  }

  const preventSqlInjection = (text: string): string => {
    return validatorJs.escape(text)
  }

  export const baseRawQueryResourceData = (orgId: number) => {
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    const baseQuery = `
    select
      rd."id",
      rd."name",
      rd."cloudId",
      rd."resourceState",
      rd."regionId",
      rd."zoneId",
      rd."resourceCreatedTime",
      rd."createdAt",
      rd."accruedCost",
      rd."variant",
      rt."id" AS "resourceTypeId",
      rt."name" AS "resourceTypeName",
      rt."label" AS "resourceTypeLabel",
      i."id" AS "integrationId",
      i."name" AS "integrationName",
      ${orgQuery.selectOrgId} AS "orgId",
      i."provider" AS "provider",
      rm."name" AS "regionName",
      rm."city" AS "regionCity",
      CASE
        WHEN rm.name IS NOT NULL
        AND rm.city IS NOT NULL THEN CONCAT(rm.name,
        ' - ',
        rm.city)
        WHEN rm.name IS NOT NULL
        AND rm.city IS NULL THEN rm.name
        ELSE NULL
      END AS "regionLabel"
    from cloud_provider_driver.resource_data rd
    left join cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
    left join cloud_provider_driver.integration i on ji."integrationId" = i.id
    ${orgQuery.join}
    left join cloud_provider_driver.resource_type rt on ji."resourceTypeId" = rt.id
    left join cloud_provider_driver.region_mapping rm on rm."regionId" = rd."regionId"
    where rd."isDeleted" IS FALSE
    AND i."isDeleted" IS FALSE
    AND ji."isDeleted" IS FALSE
    AND ${orgQuery.where}
    `
    return baseQuery
  }

  const buildCommonFilterRawQuery = (
    fieldName: string,
    values: string[] | number[],
  ) => {
    if (values?.length) {
      values = values.map((i) => {
        if (typeof i === 'string') {
          return preventSqlInjection(i)
        }
        return i
      })
      if (typeof values[0] === 'string') {
        return `"${fieldName}" IN (${values.map((i) => `'${i}'`).join(',')})`
      }
      return `"${fieldName}" IN (${values.join(',')})`
    }
    return ''
  }

  export const buildFilterRawQuery = (
    orgId: number,
    filter: FilterType,
  ): string => {
    const filters = []
    const keys = Object.keys(filter)
    if (keys?.length) {
      for (const key of keys) {
        switch (key) {
          case FilterKey.Search: {
            const text = preventSqlInjection(filter[key])
            const where = `
              (
                "name" ILIKE '%${text}%'
                OR "cloudId" ILIKE '%${text}%'
                OR "regionName" ILIKE '%${text}%'
                OR "zoneId" ILIKE '%${text}%'
                OR "resourceTypeLabel" ILIKE '%${text}%'
              )`
            filters.push(where)
            break
          }
          case FilterKey.Provider:
          case FilterKey.Region:
          case FilterKey.Zone:
          case FilterKey.ResourceType:
          case FilterKey.ResourceState:
          case FilterKey.IntegrationId: {
            if (filter[key]?.length) {
              const items = filter[key]
              const fieldName = FilterKeyColumn[key]
              const where = buildCommonFilterRawQuery(fieldName, items)
              filters.push(where)
            }
            break
          }
          case FilterKey.Department: {
            if (filter[key]?.length) {
              const items = filter[key] as number[]
              const subQuery = `
              select distinct(tm."resourceDataId") from cloud_provider_driver.tag t
              left join cloud_provider_driver.tag_mapping tm on t.id = tm."tagId"
              where
              (
                ${items
                  .map((i) => {
                    const condition = `t.value like 'node-${i}-%'`
                    return condition
                  })
                  .join(' OR')}
              )
              and t."type" = '${TagType.SERVICE_CATEGORY}'
              and t."orgId" = ${orgId}
              and t."isDeleted" IS FALSE
              and tm."resourceDataId" is not null
              `
              const where = `"id" IN (${subQuery})`
              filters.push(where)
            }
            break
          }
          case FilterKey.Tag: {
            if (filter[key]?.length) {
              const items = filter[key] as number[]
              const subQuery = `
              select distinct(tm."resourceDataId") from cloud_provider_driver.tag t
              left join cloud_provider_driver.tag_mapping tm on t.id = tm."tagId"
              where
              t.id IN (${items.join(',')})
              and t."orgId" = ${orgId}
              and t."isDeleted" IS FALSE
              and tm."resourceDataId" is not null
              `
              const where = `"id" IN (${subQuery})`
              filters.push(where)
            }
            break
          }
          case FilterKey.CreatedAt: {
            const date = filter[key]
            const startOfDateMoment = moment(date).utc().startOf('day')
            const to = startOfDateMoment.toDate()
            const from = startOfDateMoment.subtract(24, 'hour').toDate()
            const where = `(
                "createdAt" >= '${from.toISOString()}'
                AND "createdAt" < '${to.toISOString()}'
                )`
            filters.push(where)
            break
          }
        }
      }
    }

    return filters.join(' AND ')
  }

  const operatorRawQuery = (operator: ScopeOperatorEnum): string => {
    switch (operator) {
      case ScopeOperatorEnum.IS:
        return 'IN'

      case ScopeOperatorEnum.IS_NOT:
        return 'NOT IN'

      default:
        return ''
    }
  }

  const buildCommonScopeFilterRawQuery = (
    fieldName: string,
    values: string[] | number[],
    operator: string,
  ) => {
    if (values?.length) {
      values = values.map((i) => {
        if (typeof i === 'string') {
          return preventSqlInjection(i)
        }
        return i
      })

      if (typeof values[0] === 'string') {
        return `"${fieldName}" ${operator} (${values
          .map((i) => `'${i}'`)
          .join(',')})`
      }
      return `"${fieldName}" ${operator} (${values.join(',')})`
    }
    return ''
  }

  export const buildScopeFilterRawQuery = (
    filters: ScopeFilterDto[] = [],
    orgId: number,
    isDisableTagFilter?: boolean, // this is used for perspective with untagged query
  ): string => {
    const filter = []
    for (const scope of filters) {
      const { type, operator, values } = scope
      const rawOperator = operatorRawQuery(operator)
      switch (type) {
        case ScopeTypeEnum.ACCOUNT:
        case ScopeTypeEnum.ASSET:
        case ScopeTypeEnum.AZ:
        case ScopeTypeEnum.CATEGORY:
        case ScopeTypeEnum.PROVIDER:
        case ScopeTypeEnum.REGION:
        case ScopeTypeEnum.TENANT: {
          if (values?.length) {
            const items = values
            const fieldName = FilterKeyColumn[type]
            const where = buildCommonScopeFilterRawQuery(
              fieldName,
              items,
              rawOperator,
            )
            filter.push(where)
          }
          break
        }

        case ScopeTypeEnum.PRODUCT:
        case ScopeTypeEnum.CUSTOMER: {
          const isAll = (values as any[]).includes('ALL')
          const productWhere = isAll
            ? ''
            : `and p."id" ${rawOperator} (${values.join(',')})`
          const productQuery = `
          select DISTINCT(pm."resourceDataId") from cloud_provider_driver.product_mapping pm
          left join platform_iam."Product" p on p.id = pm."productId"
          where p."organizationId" = ${orgId}
          and p."isDeleted" IS FALSE
          ${productWhere}
          `
          const where = `"id" IN (${productQuery})`
          filter.push(where)

          break
        }

        case ScopeTypeEnum.DEPARTMENT: {
          if (values?.length) {
            const operatorLike =
              operator === ScopeOperatorEnum.IS ? 'LIKE' : 'NOT LIKE'
            const items = values as number[]
            const subQuery = `
            select distinct(tm."resourceDataId") from cloud_provider_driver.tag t
            left join cloud_provider_driver.tag_mapping tm on t.id = tm."tagId"
            where
            (
              ${items
                .map((i) => {
                  const condition = `t.value ${operatorLike} 'node-${i}-%'`
                  return condition
                })
                .join(' OR ')}
            )
            and t."type" = '${TagType.SERVICE_CATEGORY}'
            and t."orgId" = ${orgId}
            and t."isDeleted" IS FALSE
            and tm."resourceDataId" is not null
            `
            const where = `"id" IN (${subQuery})`
            filter.push(where)
          }
          break
        }

        case ScopeTypeEnum.TAG: {
          if (!isDisableTagFilter) {
            if (values?.length) {
              const items = values as number[]
              const subQuery = `
              select distinct(tm."resourceDataId") from cloud_provider_driver.tag t
              left join cloud_provider_driver.tag_mapping tm on t.id = tm."tagId"
              where
              t.id ${rawOperator} (${items.join(',')})
              and t."orgId" = ${orgId}
              and t."isDeleted" IS FALSE
              and tm."resourceDataId" is not null
              `
              const where = `"id" IN (${subQuery})`
              filter.push(where)
            }
          }
          break
        }

        case ScopeTypeEnum.ACCOUNT_TAG: {
          if (values?.length) {
            const items = values as number[]
            const subQuery = `
              select distinct(atm."integrationId") from cloud_provider_driver.tag t
              left join cloud_provider_driver.account_tag_mapping atm ON t.id = atm."tagId"
              where
              t.id ${rawOperator} (${items.join(',')})
              and t."orgId" = ${orgId}
              and t."isDeleted" IS FALSE
              and atm."integrationId" is not null
              `
            const where = `"integrationId" IN (${subQuery})`
            filter.push(where)
          }
          break
        }

        case ScopeTypeEnum.PERSPECTIVE_HIERARCHY: {
          if (values?.length) {
            // ALARM filter, only 1 value
            const splitedValue = values[0].toString().split('#')
            const hierarchyId = Number.parseInt(splitedValue[0])
            const hierarchyType = splitedValue[1]
            let where = ''
            if (hierarchyType === ScopePerspectiveHierarchyTypeEnum.ENTITY) {
              const productIds = [hierarchyId]
              where = `
                "id" ${rawOperator} (
                  select distinct(pm."resourceDataId")  from cloud_provider_driver.product_mapping pm
                  where pm."productId" in (${productIds.join(',')})
                  and pm."orgId" = ${orgId}
                )
              `
            } else {
              const queryProducts = `
              select distinct(p.id) from platform_iam."PerspectiveHierarchy" ph
              left join platform_iam."Product" p on p."hierarchyId" = ph.id
              where ph."organizationId" = ${orgId}
              and ph."isDeleted" IS FALSE
              and (
                ph."path" = '${hierarchyId}'
                or ph."path" like '${hierarchyId}/%'
                or ph."path" like '%/${hierarchyId}'
                or ph."path" like '%/${hierarchyId}/%'
                or ph.id = ${hierarchyId}
              )
              and p.id is not null
            `
              where = `
                "id" ${rawOperator} (
                  ${queryProducts}
                )
              `
            }
            filter.push(where)
          }
          break
        }
      }
    }

    return filter.join(' AND ')
  }

  const buildCommonOrderByRawQuery = (
    fieldName: string,
    order: SortOrder,
  ): string => {
    if (order === SortOrder.asc) {
      return `"${fieldName}" ${order} NULLS FIRST`
    }
    return `"${fieldName}" ${order} NULLS LAST`
  }

  export const buildOrderByRawQuery = (
    customOrderBy: CustomOrderByType,
  ): string => {
    if (ObjectUtils.isEmpty(customOrderBy)) {
      const fieldName = CustomOrderByKeyColumn[CustomOrderByKey.AccruedCost]
      const orderBy = buildCommonOrderByRawQuery(fieldName, SortOrder.desc)
      return orderBy
    }
    const orderByArr = []
    Object.keys(customOrderBy).forEach((key) => {
      const val = customOrderBy[key]
      switch (key) {
        case CustomOrderByKey.Name:
        case CustomOrderByKey.Provider:
        case CustomOrderByKey.Zone:
        case CustomOrderByKey.ResourceType:
        case CustomOrderByKey.ResourceState:
        case CustomOrderByKey.CreatedAt:
        case CustomOrderByKey.ResourceCreatedTime:
        case CustomOrderByKey.AccruedCost:
        case CustomOrderByKey.JobInfoIntegrationName: {
          const fieldName = CustomOrderByKeyColumn[key]
          const orderBy = buildCommonOrderByRawQuery(fieldName, val)
          orderByArr.push(orderBy)
          break
        }
        case CustomOrderByKey.Region: {
          const fieldName = CustomOrderByKeyColumn[key]
          const orderBy = buildCommonOrderByRawQuery(fieldName, val)
          orderByArr.push(orderBy)
          const orderByCity = buildCommonOrderByRawQuery('regionCity', val)
          orderByArr.push(orderByCity)
          break
        }
      }
    })

    return orderByArr.join(', ')
  }
}

export default PrismaUtils
