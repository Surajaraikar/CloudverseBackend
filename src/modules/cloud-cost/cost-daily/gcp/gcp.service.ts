import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { BigQuery } from '@google-cloud/bigquery'
import { GcpCredentialsInterface } from '../../../../common/interfaces/gcp-credentials.interface'
import GcpUtils from '../../../../utils/gcp.utils'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import moment from 'moment'
import {
  RESOURCE_LABEL_POST_ID,
  RESOURCE_LABEL_RANGE_ID,
} from '@modules/cloud-resources/container/k8s-cluster/gcp/k8s-cluster-gcp.service'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class GcpCostDailyApiService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(GcpCostDailyApiService.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    const { cloudIdentity: projectId, isSyncHistorical } = integration
    const variant = integration.variant as unknown as any
    const decryptedCredentials = (await this.securityService.decrypt(
      integration.credentials as CipherData,
    )) as GcpCredentialsInterface
    const table = GcpUtils.buildGcpTable(variant)
    const bigQueryClient = new BigQuery({
      credentials: decryptedCredentials,
      projectId: variant.billingProjectId || projectId,
    })

    const lastDate = moment().subtract(5, 'day').format(DATE_FORMAT.DATE)
    const where = isSyncHistorical
      ? `WHERE project.id='${projectId}' `
      : `WHERE project.id='${projectId}' and _PARTITIONTIME >= '${lastDate}' `

    const sql =
      `WITH bill AS (
        SELECT SPLIT(resource.global_name, '/')[OFFSET(ARRAY_LENGTH(SPLIT(resource.global_name, '/'))-1)] as cloudId, SUM(cost) AS cost, currency, _PARTITIONTIME as startDate,
        SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd,
        SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)) as discount,
        SUM(SAFE_DIVIDE(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0), currency_conversion_rate)) AS discountInUsd,
        ARRAY_TO_STRING(ARRAY(SELECT CONCAT(x.key,':',x.value) FROM UNNEST(labels) AS x), ',') as labelString ` +
      ` FROM \`${table}\` ` +
      where +
      ` GROUP BY startDate, cloudId, currency, labelString
      )
      SELECT cloudId, cost, currency, startDate, costInUsd, discount, discountInUsd,
      ARRAY_TO_STRING([
        SPLIT(SPLIT(labelString, '${RESOURCE_LABEL_RANGE_ID}:')[SAFE_OFFSET(1)], ',')[SAFE_OFFSET(0)],
        SPLIT(SPLIT(labelString, '${RESOURCE_LABEL_POST_ID}:')[SAFE_OFFSET(1)], ',')[SAFE_OFFSET(0)]
      ], '') as clusterId FROM bill;`
    this.logger.log(sql)
    return bigQueryClient.query(sql)
  }
}
