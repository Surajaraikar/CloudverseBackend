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
import { AwsRegionsEnum } from '../../../../common/enums/aws-regions.enum'
import { CloudverseTagKeyEnum } from '../../../../common/enums/cloudverse-tag-key.enum'
import { AwsCredentialsInterface } from '../../../../common/interfaces/aws-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../security/security.service'
import { GetCostDto } from './dto/get-cost.dto'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class AwsCostMonthlyService
  implements CloudApiMethodsInterface<ResultByTime>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsCostMonthlyService.name)

  async fetchAll(integration: Integration): Promise<ResultByTime[]> {
    const { credentials, createdAt } = integration
    const x = new Date(createdAt).getTime()
    let endDate = moment(x).format(DATE_FORMAT.DATE)
    let startDate = moment(x).startOf('month').format(DATE_FORMAT.DATE)
    let results: ResultByTime[] = []
    for (let mo = 1; mo <= 12; mo++) {
      const dto = new GetCostDto(
        Granularity.MONTHLY,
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
        )
        results = [...results, ...data]
      } catch (e) {
        this.logger.error(e)
      }
      endDate = moment(new Date(startDate).getTime()).format(DATE_FORMAT.DATE)
      startDate = moment(new Date(endDate).getTime())
        .subtract(1, 'month')
        .format(DATE_FORMAT.DATE)
    }
    return results
  }

  private async getAwsCostByTimePeriod(
    credentials: CipherData,
    dto: GetCostDto,
  ): Promise<ResultByTime[]> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as AwsCredentialsInterface
    const client = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })

    return await this.recursivelyGetAwsCost(client, [], dto)
  }

  private async recursivelyGetAwsCost(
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
}
