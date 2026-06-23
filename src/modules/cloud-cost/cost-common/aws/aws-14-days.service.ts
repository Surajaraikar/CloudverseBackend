import {
  CostExplorerClient,
  Dimension,
  GetCostAndUsageWithResourcesCommand,
  Granularity,
  GroupDefinitionType,
  Metric,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import moment from 'moment'
import _ from 'lodash'
import { AwsCredentialsDto } from '@common/dtos/aws-credentials.dto'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { GetCostDto } from './dto/get-cost.dto'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '../../../security/security.service'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { StringUtils } from '../../../../utils'
import { CostAWSBase } from '@modules/cloud-cost/base/cost-aws.base'
import { USAGE_TYPE_GROUP } from '@common/constants/usage-type-group.constant'

@Injectable()
export class AwsCostDaily14DaysApiService
  extends CostAWSBase
  implements CloudApiMethodsInterface<ResultByTime>
{
  constructor(private readonly securityService: SecurityService) {
    super()
  }

  private readonly SERVICE_NAME = AwsCostDaily14DaysApiService.name
  private readonly logger = new Logger(this.SERVICE_NAME)

  async fetchAll(integration: Integration): Promise<ResultByTime[]> {
    const { credentials } = integration
    const curDate = new Date().getTime()
    const endDate = moment(curDate).format(DATE_FORMAT.DATE)
    const startDate = moment(curDate)
      .subtract(14, 'days')
      .format(DATE_FORMAT.DATE)
    const dto = new GetCostDto(
      Granularity.DAILY,
      [
        Metric.NET_UNBLENDED_COST,
        Metric.UNBLENDED_COST,
        Metric.AMORTIZED_COST,
        Metric.NET_AMORTIZED_COST,
      ], // TODO: consider remove amortized cost and net amortized cost
      startDate,
      endDate,
      undefined,
      [{ Key: Dimension.RESOURCE_ID, Type: GroupDefinitionType.DIMENSION }],
    )
    try {
      return await this.getAwsCostByTimePeriod(
        credentials as CipherData,
        dto,
        integration,
      )
    } catch (e) {
      this.logger.error(e)
      return []
    }
  }

  private async getAwsCostByTimePeriod(
    credentials: CipherData,
    dto: GetCostDto,
    integration?: Integration,
  ): Promise<ResultByTime[]> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as AwsCredentialsDto
    const client = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })

    let costData = await this.recursivelyGetAwsCost(client, [], dto)
    // The Dimensions 'EC2: Running Hours' will fetch only EC2 cost and usage so we need to
    // call request twice, the first one to get whole cost of all asset, then the second one
    // to get the usage hours, then we merge them
    const usageHourDto = _.cloneDeep(dto)
    if (dto.filter) {
      usageHourDto.filter = {
        And: [
          dto.filter,
          {
            Dimensions: {
              Key: 'USAGE_TYPE_GROUP',
              Values: USAGE_TYPE_GROUP,
            },
          },
        ],
      }
    } else {
      usageHourDto.filter = {
        Dimensions: {
          Key: 'USAGE_TYPE_GROUP',
          Values: USAGE_TYPE_GROUP,
        },
      }
    }
    usageHourDto.metrics.push(Metric.USAGE_QUANTITY)
    const usageHourMapping = {}
    try {
      const usageHourData = await this.recursivelyGetAwsCost(
        client,
        [],
        usageHourDto,
      )
      // Mapping usageHourData to a Map to easier to merge UsageHour into CostData
      for (const data of usageHourData) {
        const { TimePeriod, Groups } = data
        for (const group of Groups) {
          const { Keys, Metrics } = group
          const cloudIdKey = Keys[0] // Since we only have one dimension: cloudverse-aws-id
          const usageHourMappingKey = StringUtils.buildUsageHourMappingKey(
            TimePeriod,
            cloudIdKey,
          )
          usageHourMapping[usageHourMappingKey] = Metrics.UsageQuantity
        }
      }
    } catch (e) {
      this.logger.error(`Failed to get usage hour: ${JSON.stringify(e)}`)
    }

    // Resource Applied Savings Plan and RI
    const resourceAppliedSavingsPlanAndReservedInstance =
      await this.updateResourceWithSavingsPlanAndReservedInstance(
        credentials,
        [],
        _.cloneDeep(dto),
      )
    const resourceAppliedSavings = new Set()
    for (const resourceApplied of resourceAppliedSavingsPlanAndReservedInstance) {
      const { Groups, TimePeriod } = resourceApplied
      for (const group of Groups) {
        const { Keys } = group
        const resourceAppliedKey = StringUtils.buildUsageHourMappingKey(
          TimePeriod,
          Keys[0],
        )
        resourceAppliedSavings.add(resourceAppliedKey)
      }
    }

    //Credit
    const creditMapping = {}
    try {
      const creditCost = await this.getCreditCost(client, _.cloneDeep(dto))
      for (const data of creditCost) {
        const { Groups, TimePeriod } = data
        for (const group of Groups) {
          const { Keys, Metrics } = group
          const cloudIdKey = Keys[0] // Since we only have one dimension: cloudverse-aws-id
          const key = StringUtils.buildUsageHourMappingKey(
            TimePeriod,
            cloudIdKey,
          )
          creditMapping[key] = Metrics?.UnblendedCost?.Amount || 0
        }
      }
    } catch (e) {
      this.logger.error(`Failed to get Credit: ${JSON.stringify(e)}`)
    }

    // After get all data, we merge usage hour into costData
    for (const data of costData) {
      const { TimePeriod, Groups } = data
      for (const group of Groups) {
        const { Keys, Metrics } = group
        const cloudIdKey = Keys[0] // Since we only have one dimension: cloudverse-aws-id
        const usageHourMappingKey = StringUtils.buildUsageHourMappingKey(
          TimePeriod,
          cloudIdKey,
        )
        if (usageHourMapping[usageHourMappingKey]) {
          Metrics.UsageQuantity = usageHourMapping[usageHourMappingKey]
        }

        group['isSavingsApplied'] =
          resourceAppliedSavings.has(usageHourMappingKey)

        let credit = 0
        if (creditMapping[usageHourMappingKey]) {
          credit = creditMapping[usageHourMappingKey]
        }
        group['credit'] = credit
      }
    }

    if (integration) {
      const externalCost = await this.getExternalCost(client, dto, integration)
      costData = costData.concat(externalCost)
    }

    return costData
  }

  async recursivelyGetAwsCost(
    client: CostExplorerClient,
    results: ResultByTime[],
    dto: GetCostDto,
    nextPageToken?: string,
  ): Promise<ResultByTime[]> {
    dto.nextPageToken = nextPageToken
    const command = new GetCostAndUsageWithResourcesCommand(dto.toAwsParams())
    try {
      const { ResultsByTime: resultsByTime, NextPageToken } = await client.send(
        command,
      )

      results = [...results, ...resultsByTime]

      this.logger.log({
        description: 'recursivelyGetAwsCost-14days',
        data: results.length,
        params: dto.toAwsParams(),
      })

      if (NextPageToken) {
        return await this.recursivelyGetAwsCost(
          client,
          results,
          dto,
          NextPageToken,
        )
      }

      return results
    } catch (e) {
      this.logger.log({
        description: 'recursivelyGetAwsCost-14days-ERROR',
        params: dto.toAwsParams(),
      })
      throw new InternalServerErrorException(e)
    }
  }

  //   update the resource applied the Savings Plan and Reserved Instance
  async updateResourceWithSavingsPlanAndReservedInstance(
    credentials: CipherData,
    results: ResultByTime[],
    dto: GetCostDto,
  ): Promise<Array<ResultByTime>> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as AwsCredentialsDto
    const client = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })

    // Aggregate costs by Amortized costs
    dto.metrics = [Metric.AMORTIZED_COST]

    // Purchase option is Savings Plans and Reserved, and Aggregate costs by Amortized costs
    if (dto.filter) {
      dto.filter = {
        And: [
          dto.filter,
          {
            Dimensions: {
              Key: 'PURCHASE_TYPE',
              Values: ['Savings Plans', 'Reserved'],
            },
          },
        ],
      }
    } else {
      dto.filter = {
        Dimensions: {
          Key: 'PURCHASE_TYPE',
          Values: ['Savings Plans', 'Reserved'],
        },
      }
    }

    /*
    Example output:
      {
    Estimated: true,
    Groups: [
      {
        Keys: [ 'NoResourceId' ],
        Metrics: { AmortizedCost: { Amount: '0', Unit: 'USD' } }
      },
      {
        Keys: [ 'i-0014ac8e9c9b64aba' ],
        Metrics: { AmortizedCost: { Amount: '1.66053696', Unit: 'USD' } }
      },
    ],
    TimePeriod: { End: '2023-11-23T00:00:00Z', Start: '2023-11-22T00:00:00Z' },
    Total: {}
  }
     */

    return this.recursivelyGetAwsCost(client, results, dto)
  }
}
