import { Injectable, Logger } from '@nestjs/common'
import { DoCredentialsInterface } from './../../../../common/interfaces/do'
import { Integration } from '../../../integrations/entities/integration.entity'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { HttpUtils } from '../../../../utils'
import { DOApiUri } from '../../../../common/constants/cloudinit.constant'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

@Injectable()
export class DoCostBillingApiService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(DoCostBillingApiService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<any[]> {
    let result = await this.fetchCostByCurrentDate(integration)
    if (integration.isSyncHistorical) {
      result = result.concat(await this.fetchHistoricalCost(integration))
    }

    return result
  }

  async fetchHistoricalCost(integration: Integration): Promise<any[]> {
    const credentials = integration.credentials as CipherData

    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as DoCredentialsInterface
    const { accessToken } = decryptedCredentials
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'customers', 'my', 'invoices'),
        {},
        { Authorization: `Bearer ${accessToken}` },
      )
      return response.invoices?.map((invoice) => {
        return {
          month_to_date_usage: invoice.amount,
          generated_at: invoice.invoice_period,
        }
      })
    } catch (e) {
      this.logger.warn(
        `Error fetching cost from billing: ${e.message}, integration: ${integration.id} ${e.stack}`,
      )
      // TODO: need to handle this error
      return []
    }
  }

  async fetchCostByCurrentDate(integration: Integration): Promise<any[]> {
    const credentials = integration.credentials as CipherData

    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as DoCredentialsInterface
    const { accessToken } = decryptedCredentials
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'customers', 'my', 'balance'),
        {},
        { Authorization: `Bearer ${accessToken}` },
      )
      return [response]
    } catch (e) {
      this.logger.warn(
        `Error fetching cost from billing: ${e.message}, integration: ${integration.id} ${e.stack}`,
      )
      // TODO: need to handle this error
      return []
    }
  }
}
