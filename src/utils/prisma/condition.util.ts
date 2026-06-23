import { MappingOperatorEnum } from '@common/enums/custom-data-filter.enum'
import { FilterTypeEnum } from '@common/enums/filter-types.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CustomDataFilterInput } from '@modules/data-filter/dto/custom-data-filter.input.dto'
import { PreConditionFilter } from '@modules/data-filter/dto/pre-condition-filter'

// this is used for dataFilter api
const buildPreConditionForDataFilter = (
  precondition: PreConditionFilter[] = [],
  filterType: FilterTypeEnum,
): any[] => {
  switch (filterType) {
    case FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID:
    case FilterTypeEnum.INTEGRATION_ID: {
      const groupedConditions = precondition.reduce((acc, condition) => {
        const { filterType, value } = condition

        switch (filterType) {
          case FilterTypeEnum.RECOMMENDATION_PROVIDER:
          case FilterTypeEnum.PROVIDER: {
            if (!acc.provider) acc.provider = []
            acc.provider.push(
              buildConditionByOperator(ScopeOperatorEnum.IS, value) as any,
            )
            break
          }
        }
        return acc
      }, {} as { provider?: CloudProvider[] })

      return Object.entries(groupedConditions).map(([key, values]) => {
        if (Array.isArray(values) && values.length > 1) {
          return { OR: values.map((value) => ({ [key]: value })) }
        }
        return { [key]: values[0] }
      })
    }
    default:
      return []
  }
}

const buildConditionByOperator = (operator: string, values: any[]) => {
  switch (operator) {
    case ScopeOperatorEnum.IS:
    case ScopeOperatorEnum.CONTAINS:
      return {
        [MappingOperatorEnum[operator]]: values,
      }

    case ScopeOperatorEnum.IS_NOT:
      return {
        [MappingOperatorEnum[operator]]: values,
      }

    case ScopeOperatorEnum.DOES_NOT_CONTAIN:
      return {
        [MappingOperatorEnum[operator]]: {
          contains: values,
        },
      }

    case ScopeOperatorEnum.IS_IN:
      return {
        [MappingOperatorEnum[operator]]: values,
      }

    case ScopeOperatorEnum.IS_NOT_IN:
      return {
        [MappingOperatorEnum[operator]]: values,
      }

    default:
      return {}
  }
}

const buildFilterQueryFromPrecondition = (
  dataFilterInput: CustomDataFilterInput,
): any[] => {
  const { filterType, precondition } = dataFilterInput

  if (!precondition || precondition.length === 0) return []

  switch (filterType) {
    case ScopeTypeEnum.ACCOUNT:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    case ScopeTypeEnum.REGION:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              jobInfo: {
                integration: {
                  provider: buildConditionByOperator(operator, values),
                },
              },
            }
          }
          case ScopeTypeEnum.ACCOUNT: {
            return {
              jobInfo: {
                integration: {
                  id: buildConditionByOperator(
                    operator,
                    values.map((i) => Number.parseInt(i)),
                  ),
                },
              },
            }
          }
        }
      })

    case ScopeTypeEnum.AZ:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              jobInfo: {
                integration: {
                  provider: buildConditionByOperator(operator, values),
                },
              },
            }
          }
          case ScopeTypeEnum.ACCOUNT: {
            return {
              jobInfo: {
                integration: {
                  id: buildConditionByOperator(
                    operator,
                    values.map((i) => Number.parseInt(i)),
                  ),
                },
              },
            }
          }
        }
      })

    case ScopeTypeEnum.ASSET:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              jobInfo: {
                integration: {
                  provider: buildConditionByOperator(operator, values),
                },
              },
            }
          }
          case ScopeTypeEnum.ACCOUNT: {
            return {
              jobInfo: {
                integration: {
                  id: buildConditionByOperator(
                    operator,
                    values.map((i) => Number.parseInt(i)),
                  ),
                },
              },
            }
          }
          case ScopeTypeEnum.REGION: {
            return {
              regionId: buildConditionByOperator(operator, values),
            }
          }
          case ScopeTypeEnum.AZ: {
            return {
              zoneId: buildConditionByOperator(operator, values),
            }
          }
          case ScopeTypeEnum.CATEGORY: {
            return {
              jobInfo: {
                resourceType: {
                  name: buildConditionByOperator(
                    operator,
                    values.map((i) => ResourceTypeEnum[i]),
                  ),
                },
              },
            }
          }
          case ScopeTypeEnum.PRODUCT: {
            return {
              productMapping: {
                some: {
                  productId: buildConditionByOperator(
                    operator,
                    values.map((i) => Number.parseInt(i)),
                  ),
                },
              },
            }
          }
        }
      })

    case ScopeTypeEnum.TAG:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    jobInfo: {
                      integration: {
                        provider: buildConditionByOperator(operator, values),
                      },
                    },
                  },
                },
              },
            }
          }
          case ScopeTypeEnum.ACCOUNT: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    jobInfo: {
                      integration: {
                        id: buildConditionByOperator(
                          operator,
                          values.map((i) => Number.parseInt(i)),
                        ),
                      },
                    },
                  },
                },
              },
            }
          }
          case ScopeTypeEnum.REGION: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    regionId: buildConditionByOperator(operator, values),
                  },
                },
              },
            }
          }
          case ScopeTypeEnum.AZ: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    zoneId: buildConditionByOperator(operator, values),
                  },
                },
              },
            }
          }
          case ScopeTypeEnum.CATEGORY: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    jobInfo: {
                      resourceType: {
                        name: buildConditionByOperator(
                          operator,
                          values.map((i) => ResourceTypeEnum[i]),
                        ),
                      },
                    },
                  },
                },
              },
            }
          }
          case ScopeTypeEnum.PRODUCT: {
            return {
              tagMapping: {
                some: {
                  resourceData: {
                    productMapping: {
                      some: {
                        productId: buildConditionByOperator(
                          operator,
                          values.map((i) => Number.parseInt(i)),
                        ),
                      },
                    },
                  },
                },
              },
            }
          }
        }
      })

    case ScopeTypeEnum.ACCOUNT_TAG:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
          case ScopeTypeEnum.ACCOUNT: {
            return {
              id: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    default:
      return []
  }
}

const buildLineItemFilterQueryFromPrecondition = (
  dataFilterInput: CustomDataFilterInput,
): any[] => {
  const { filterType, precondition, provider } = dataFilterInput

  if (!precondition || precondition.length === 0) {
    if (provider) {
      return [
        {
          provider: provider,
        },
      ]
    }
    return []
  }

  switch (filterType) {
    case ScopeTypeEnum.ACCOUNT:
    case ScopeTypeEnum.INTEGRATION_ID:
    case ScopeTypeEnum.BILLING_ACCOUNT:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            if (provider) {
              values.push(provider)
            }
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    case ScopeTypeEnum.REGION:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            if (provider) {
              values.push(provider)
            }
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    case ScopeTypeEnum.TAG:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    case ScopeTypeEnum.CATEGORY:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            if (provider) {
              values.push(provider)
            }
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    case ScopeTypeEnum.RESOURCE_GROUP:
      return precondition.map((condition) => {
        const { type, operator, values } = condition
        switch (type) {
          case ScopeTypeEnum.PROVIDER: {
            if (provider) {
              values.push(provider)
            }
            return {
              provider: buildConditionByOperator(operator, values),
            }
          }
        }
      })

    default:
      return []
  }
}

const isSelectAllCondition = (conditionValues: any[] = []): boolean => {
  return conditionValues.findIndex((item) => item === 'ALL') !== -1
}

export {
  buildFilterQueryFromPrecondition,
  buildLineItemFilterQueryFromPrecondition,
  buildPreConditionForDataFilter,
  isSelectAllCondition,
}
