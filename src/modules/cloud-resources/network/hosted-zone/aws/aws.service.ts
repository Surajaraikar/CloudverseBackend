import { Tag } from '@aws-sdk/client-ec2'
import { GetHostedZoneDto } from './dto/get-hosted-zone.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { AwsRegions } from '@common/constants/region.constant'
import {
  HostedZone,
  Route53Client,
  ListHostedZonesCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-route-53'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AwsHostedZoneService
  implements CloudApiMethodsInterface<HostedZone>
{
  private logger = new Logger(AwsHostedZoneService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<HostedZone[]> {
    const { id, orgId, credentials } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let HostedZones = []
    try {
      HostedZones = await this.getAwsHostedZonesByRegion(
        credentials as CipherData,
        AwsRegions[0],
      )

      this.logger.log(
        `[${orgId}] Total Current Hosted Zone => ${HostedZones.length}`,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_HOSTED_ZONE} integrationId ${id}: ${e.message}`,
      )
    }

    return HostedZones
  }

  private async getAwsHostedZonesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<HostedZone[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new Route53Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsHostedZones(client, [])
  }

  private async getAwsHostedZones(
    client: Route53Client,
    results: HostedZone[],
    marker?: string,
  ): Promise<HostedZone[]> {
    const dto = new GetHostedZoneDto(marker)
    const command = new ListHostedZonesCommand(dto.toAwsParams())
    try {
      const { HostedZones, IsTruncated, Marker, NextMarker } =
        await client.send(command)

      if (!ArrayUtils.isEmpty(HostedZones)) {
        for (const hostedZone of HostedZones) {
          const customHostedZone = hostedZone as unknown as any
          const tags = await this.getAwsTagHostedZoneByResourceId(
            client,
            hostedZone.Id,
          )
          customHostedZone.Tags = tags
          results = [...results, customHostedZone]
        }
      }
      if (IsTruncated) {
        return await this.getAwsHostedZones(client, results, NextMarker)
      } else if (Marker) {
        return await this.getAwsHostedZones(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagHostedZoneByResourceId(
    client: Route53Client,
    resourceId: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceId: resourceId,
      ResourceType: 'hostedzone',
    })
    try {
      const { ResourceTagSet } = await client.send(command)

      if (ResourceTagSet) {
        return ResourceTagSet.Tags
      }
    } catch (e) {
      this.logger.warn(
        `Get tag for aws hosted zone id ${resourceId} => faild: `,
        e,
      )
    }
    return []
  }
}
