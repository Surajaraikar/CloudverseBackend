import {
  GetRegionsCommand,
  LightsailClient,
  Region,
} from '@aws-sdk/client-lightsail'
import { Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AwsRegionsEnum } from '../../../../../common/enums/aws-regions.enum'
import { AwsCredentialsInterface } from '../../../../../common/interfaces/aws-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { GetRegionDto } from './dto/get-regions.dto'

@Injectable()
export class AwsCeRegionService implements CloudApiMethodsInterface<Region> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Region[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new LightsailClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials as AwsCredentialsInterface,
    })
    const dto = new GetRegionDto()
    const command = new GetRegionsCommand(dto.toAwsParams())
    const { regions } = await client.send(command)
    return regions
  }
}
