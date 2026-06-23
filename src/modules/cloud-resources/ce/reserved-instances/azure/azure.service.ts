import { BadRequestException, Injectable } from '@nestjs/common'
import { AzureUtils } from '../../../../../utils'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import {
  AzureReservationAPI,
  ReservationResponse,
} from '@azure/arm-reservations'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeReservedInstanceService
  implements CloudApiMethodsInterface<ReservationResponse>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<ReservationResponse[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { subscriptionId, tenantId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface
      const reservationClient = new AzureReservationAPI(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      )
      const data = await (
        await reservationClient.reservation.listAll().byPage().next()
      ).value
      return data
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_RESERVED_INSTANCE,
      )
    }
  }
}
