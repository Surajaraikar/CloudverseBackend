import {
  CostExplorerClient,
  GetCostAndUsageCommand,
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
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { GetCostDto } from './dto/get-cost.dto'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { StringUtils } from '../../../../utils'
import { CostAWSBase } from '@modules/cloud-cost/base/cost-aws.base'
import { USAGE_TYPE_GROUP } from '@common/constants/usage-type-group.constant'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'

@Injectable()
export class AwsCostDailyApiService
  extends CostAWSBase
  implements CloudApiMethodsInterface<ResultByTime>
{
  constructor(private readonly securityService: SecurityService) {
    super()
  }

  private logger = new Logger(AwsCostDailyApiService.name)

  async fetchAll(
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<ResultByTime[]> {
    const { id, isSyncHistorical } = integration

    if (isSyncHistorical) {
      this.logger.log(`Pull cost historical data integration id: ${id}`)
      return await this.getAwsCostHistorical(integration)
    }

    return await this.getAwsCostByDay(integration, options)
  }

  private async getAwsCostHistorical(
    integration: Integration,
  ): Promise<ResultByTime[]> {
    const { credentials, createdAt } = integration
    const x = new Date(createdAt).getTime()
    let endDate = moment(x).format(DATE_FORMAT.DATE)
    let startDate = moment(x).subtract(30, 'days').format(DATE_FORMAT.DATE)
    let results: ResultByTime[] = []
    for (let mo = 1; mo <= 3; mo++) {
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
        [
          {
            Key: CloudverseTagKeyEnum.AWS,
            Type: GroupDefinitionType.TAG,
          },
        ],
        {
          Dimensions: {
            Key: 'LINKED_ACCOUNT',
            Values: [integration.cloudIdentity],
          },
        },
      )
      try {
        const data = await this.getAwsCostByTimePeriod(
          credentials as CipherData,
          dto,
          integration,
        )
        results = [...results, ...data]
      } catch (e) {
        this.logger.error(e)
      }
      endDate = moment(new Date(startDate).getTime()).format(DATE_FORMAT.DATE)
      startDate = moment(new Date(endDate).getTime())
        .subtract(30, 'days')
        .format(DATE_FORMAT.DATE)
    }
    return results
  }

  private async getAwsCostByDay(
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<ResultByTime[]> {
    const { credentials } = integration
    const endDate = options?.end
      ? moment(options.end).format(DATE_FORMAT.DATE)
      : moment().format(DATE_FORMAT.DATE)
    const startDate = options?.start
      ? moment(options.start).format(DATE_FORMAT.DATE)
      : moment().subtract(2, 'days').format(DATE_FORMAT.DATE)
    let results: ResultByTime[] = []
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
      [
        {
          Key: CloudverseTagKeyEnum.AWS,
          Type: GroupDefinitionType.TAG,
        },
      ],
      {
        Dimensions: {
          Key: 'LINKED_ACCOUNT',
          Values: [integration.cloudIdentity],
        },
      },
    )
    try {
      const data = await this.getAwsCostByTimePeriod(
        credentials as CipherData,
        dto,
        integration,
      )
      results = [...results, ...data]
    } catch (e) {
      this.logger.error(e)
    }
    return results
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
    const command = new GetCostAndUsageCommand(dto.toAwsParams())
    try {
      const { ResultsByTime: resultsByTime, NextPageToken } = await client.send(
        command,
      )

      results = [...results, ...resultsByTime]
      this.logger.log({
        description: 'recursivelyGetAwsCost-daily',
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
      credentials as CipherData,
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
    Example output data:
      {
    Estimated: true,
    Groups: [
      {
        Keys: [ 'NoResourceId' ],
        Metrics: { AmortizedCost: { Amount: '0', Unit: 'USD' } }
      },
      {
        Keys: [ 'i-0e6894b0daf26ba13' ],
        Metrics: { AmortizedCost: { Amount: '3.03460824', Unit: 'USD' } }
      }
    ],
    TimePeriod: { End: '2023-11-23T00:00:00Z', Start: '2023-11-22T00:00:00Z' },
    Total: {}
  }
     */

    return this.recursivelyGetAwsCost(client, results, dto)
  }
}
