import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '../../../integrations/entities/integration.entity'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import moment from 'moment'
import { RANGE_YEAR_AVAILABLE } from '../../../../common/constants/cost-oracle'
import { CurrencyUnit, Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CostBillingInterface } from '@common/interfaces/cost-daily.interface'

@Injectable()
export class OracleCostBillingApiService
  implements CloudApiMethodsInterface<any>
{
  private logger = new Logger(OracleCostBillingApiService.name)
  constructor(
    private readonly securityService: SecurityService,
    private readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    integration: Integration,
    jobInfoId: number,
  ): Promise<CostBillingInterface[]> {
    // Decrypt Credentials
    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials as CipherData,
    )
    const { tenancyId } = decryptedCredentials

    const isSyncHistorical = integration.isSyncHistorical

    const currentDate = moment().utc().startOf('day').format(DATE_FORMAT.DATE)
    // for syncHistorical

    const startDateToSyncHistorical = moment()
      .utc()
      .subtract(RANGE_YEAR_AVAILABLE, 'year')
      .startOf('month')
      .startOf('day')
      .format(DATE_FORMAT.DATE)

    // for sync Daily

    let startDateToSyncDaily = moment()
      .utc()
      .subtract(3, 'day')
      .startOf('day')
      .format(DATE_FORMAT.DATE)

    if (moment().utc().date() != 1) {
      startDateToSyncDaily = moment()
        .utc()
        .startOf('month')
        .startOf('day')
        .format(DATE_FORMAT.DATE)
    }

    const startDate = isSyncHistorical
      ? startDateToSyncHistorical
      : startDateToSyncDaily

    const query = Prisma.sql`
    SELECT 
      ocau."chargePeriodStart"::DATE AS date, 
      sum("billedCost") AS "costInSgd"
    FROM cloud_provider_driver.oracle_cost_and_usage ocau 
    WHERE 
      ocau."subAccountId" = ${tenancyId}
      AND ocau."integrationId" = ${integration.id}
      AND ocau."chargePeriodStart"::DATE >= CAST(${startDate} AS DATE)
      AND ocau."chargePeriodStart"::DATE <= CAST(${currentDate} AS DATE)
    GROUP BY date`

    const res = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ date: Date; costInSgd: number }[]>(query)
      .catch((e) => {
        this.logger.warn(e)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return res.map((item) => {
      const formattedDate = moment(item.date).utc().startOf('day').toDate()
      return {
        jobInfoId,
        date: formattedDate,
        billingCycle: moment(formattedDate).utc().format(DATE_FORMAT.YM),
        amount: item.costInSgd,
        amountInUsd: item.costInSgd,
        currencyUnit: CurrencyUnit.SGD,
      }
    })
  }
}
