import { CostExplorerClient, ResultByTime } from '@aws-sdk/client-cost-explorer'
import { GetCostDto } from '../cost-daily/aws/dto/get-cost.dto'
import { Integration } from '@prisma/client'
import AssetUtils from '@utils/asset.utils'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { USAGE_TYPE_EGRESS_GROUP } from '@common/constants/usage-type-group.constant'
import { StringUtils } from '@utils'
import _ from 'lodash'
import { Logger } from '@nestjs/common'

export abstract class CostAWSBase {
  abstract recursivelyGetAwsCost(
    client: CostExplorerClient,
    results: ResultByTime[],
    dto: GetCostDto,
    nextPageToken?: string,
  ): Promise<ResultByTime[]>

  async getExternalCost(
    client: CostExplorerClient,
    dto: GetCostDto,
    integration: Integration,
  ): Promise<ResultByTime[]> {
    const egressCost = await this.getEgressCost(client, dto, integration)
    const externalCost = [...egressCost]
    return externalCost
  }

  async getEgressCost(
    client: CostExplorerClient,
    dto: GetCostDto,
    integration: Integration,
  ): Promise<ResultByTime[]> {
    const cloudId = AssetUtils.getCloudId(ResourceTypeEnum.EGRESS, integration)
    const egressCostDTO = _.cloneDeep(dto)
    if (dto.filter) {
      egressCostDTO.filter = {
        And: [
          dto.filter,
          {
            Dimensions: {
              Key: 'USAGE_TYPE_GROUP',
              Values: USAGE_TYPE_EGRESS_GROUP,
            },
          },
        ],
      }
    } else {
      egressCostDTO.filter = {
        Dimensions: {
          Key: 'USAGE_TYPE_GROUP',
          Values: USAGE_TYPE_EGRESS_GROUP,
        },
      }
    }

    const costData = await this.recursivelyGetAwsCost(client, [], egressCostDTO)
    const costMapping = {}
    for (const data of costData) {
      const { TimePeriod, Groups } = data
      const mappingKey = StringUtils.buildUsageHourMappingKey(
        TimePeriod,
        cloudId,
      )
      costMapping[mappingKey] = _.cloneDeep(data)
      let totalUsage = 0
      for (const group of Groups) {
        const { Metrics } = group
        totalUsage += Number(Metrics.AmortizedCost?.Amount) || 0
      }

      if (Groups.length) {
        costMapping[mappingKey].Groups = [
          {
            Keys: [cloudId],
            Metrics: {
              NetUnblendedCost: {
                Amount: totalUsage.toString(),
                Unit: data.Groups[0].Metrics.NetUnblendedCost?.Unit,
              },
              UnblendedCost: {
                Amount: totalUsage.toString(),
                Unit: data.Groups[0].Metrics.UnblendedCost?.Unit,
              },
            },
          },
        ]
      }
    }

    Logger.log({
      describe: '_getExternalCost',
      dto: JSON.stringify(egressCostDTO),
      egressCost: JSON.stringify(Object.values(costMapping)),
    })

    return Object.values(costMapping)
  }

  async getCreditCost(
    client: CostExplorerClient,
    dto: GetCostDto,
  ): Promise<ResultByTime[]> {
    const creditDTO = _.cloneDeep(dto)
    if (dto.filter) {
      creditDTO.filter = {
        And: [
          dto.filter,
          {
            Dimensions: {
              Key: 'RECORD_TYPE',
              Values: ['Credit'],
            },
          },
        ],
      }
    } else {
      creditDTO.filter = {
        Dimensions: {
          Key: 'RECORD_TYPE',
          Values: ['Credit'],
        },
      }
    }

    const costData = await this.recursivelyGetAwsCost(client, [], creditDTO)
    return costData
  }
}
