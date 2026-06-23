import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import {
  DoInvoicesInterface,
  DoCredentialsInterface,
  DoInvoiceInfoInterface,
  DoCostMonthlyInterface,
} from './../../../../common/interfaces/do'
import { Integration } from '../../../integrations/entities/integration.entity'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { HttpUtils } from '../../../../utils'
import { DOApiUri } from '../../../../common/constants/cloudinit.constant'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

@Injectable()
export class DoCostMonthlyService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(DoCostMonthlyService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<any[]> {
    let costMonthlyResources = [] as DoCostMonthlyInterface[]
    const credentials = integration.credentials as CipherData
    const allInvoices = await this.getAllInvoices(credentials)
    const { invoices, invoice_preview } = allInvoices

    // Get billing monthly
    for (const invoice of invoices) {
      const billingFilters = await this.getBillingInInvoice(
        credentials,
        invoice,
      )
      costMonthlyResources = costMonthlyResources.concat(billingFilters)
    }

    // Get billing current monthly
    if (invoice_preview) {
      const billingPreviews = await this.getBillingInInvoice(
        credentials,
        invoice_preview,
      )

      costMonthlyResources = costMonthlyResources.concat(billingPreviews)
    }

    return costMonthlyResources
  }

  private async getBillingInInvoice(
    credentials: CipherData,
    invoice: DoInvoiceInfoInterface,
  ): Promise<DoCostMonthlyInterface[]> {
    let billingFilters = [] as DoCostMonthlyInterface[]
    const { invoice_period, invoice_uuid } = invoice
    try {
      const billings = await this.getBillingInvoiceById(
        credentials,
        invoice_uuid,
      )

      billingFilters = billings
        // .filter((b) => b.resource_id || b.resource_uuid)
        .map((billing) => {
          return {
            ...billing,
            period: invoice_period,
          }
        })
    } catch (e) {
      this.logger.error(
        `Get billing invoice digital ocean failed! invoice_period: ${invoice_period} invoice_uuid: ${invoice_uuid}, ${e}`,
      )
    }
    return billingFilters
  }

  private async getAllInvoices(
    credentials: CipherData,
  ): Promise<DoInvoicesInterface> {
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
      return response
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  private async getBillingInvoiceById(
    credentials: CipherData,
    id: string,
  ): Promise<DoCostMonthlyInterface[]> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as DoCredentialsInterface
    const { accessToken } = decryptedCredentials
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'customers', 'my', 'invoices', id),
        {},
        { Authorization: `Bearer ${accessToken}` },
      )
      return response?.invoice_items || []
    } catch (e) {
      throw new BadRequestException(e)
    }
  }
}
