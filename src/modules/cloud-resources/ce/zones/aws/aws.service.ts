import {
  AvailabilityZone,
  DescribeAvailabilityZonesCommand,
  EC2Client,
} from '@aws-sdk/client-ec2'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AwsRegions } from '../../../../../common/constants/region.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { GetZonesDto } from './dto/get-zones.dto'

@Injectable()
export class AwsCeZoneService
  implements CloudApiMethodsInterface<AvailabilityZone>
{
  private logger = new Logger(AwsCeZoneService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<AvailabilityZone[]> {
    const { credentials, orgId, id } = integration
    let cloudZones = []
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const zones = await this.getAwsCeZonesByRegion(
            credentials as CipherData,
            region,
          )

          cloudZones = [...cloudZones, ...zones]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(`[${orgId}] Total Current Zone => ${cloudZones.length}`)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAILED_TO_SYNC_INTEGRATION_ID}${id}: ${e.message}`,
      )
    }

    return cloudZones
  }

  private async getAwsCeZonesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<AvailabilityZone[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    const dto = new GetZonesDto()
    const command = new DescribeAvailabilityZonesCommand(dto.toAwsParams())
    const { AvailabilityZones } = await client.send(command)
    return AvailabilityZones
  }
}
