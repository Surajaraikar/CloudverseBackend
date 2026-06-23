import { Tag } from '@aws-sdk/client-ec2'
import { GetHealthCheckDto } from './dto/get-health-check.dto'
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
  HealthCheck,
  Route53Client,
  ListHealthChecksCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-route-53'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AwsNetworkHealthCheckService
  implements CloudApiMethodsInterface<HealthCheck>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsNetworkHealthCheckService.name)
  async fetchAll(integration: Integration): Promise<HealthCheck[]> {
    const { id, orgId, credentials } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let HealthChecks = []
    try {
      HealthChecks = await this.getAwsHealthChecksByRegion(
        credentials as CipherData,
        AwsRegions[0],
      )

      this.logger.log(
        `[${orgId}] Total Current Health Check => ${HealthChecks.length}`,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_HEALTH_CHECK} integrationId ${id}: ${e.message}`,
      )
    }

    return HealthChecks
  }

  private async getAwsHealthChecksByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<HealthCheck[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new Route53Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsHealthChecks(client, [])
  }

  private async getAwsHealthChecks(
    client: Route53Client,
    results: HealthCheck[],
    marker?: string,
  ): Promise<HealthCheck[]> {
    const dto = new GetHealthCheckDto(marker)
    const command = new ListHealthChecksCommand(dto.toAwsParams())
    try {
      const { HealthChecks, IsTruncated, Marker, NextMarker } =
        await client.send(command)

      if (!ArrayUtils.isEmpty(HealthChecks)) {
        for (const healthCheck of HealthChecks) {
          const customHealthCheck = healthCheck as unknown as any
          // get Tags for Health Check
          const tags = await this.getAwsTagHealthCheckByResourceId(
            client,
            healthCheck.Id,
          )
          customHealthCheck.Tags = tags
          results = [...results, customHealthCheck]
        }
      }
      if (IsTruncated) {
        return await this.getAwsHealthChecks(client, results, NextMarker)
      } else if (Marker) {
        return await this.getAwsHealthChecks(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagHealthCheckByResourceId(
    client: Route53Client,
    resourceId: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceId: resourceId,
      ResourceType: 'healthcheck',
    })
    try {
      const { ResourceTagSet } = await client.send(command)

      if (ResourceTagSet) {
        return ResourceTagSet.Tags
      }
    } catch (e) {
      this.logger.warn(
        `Get tag for aws health check id ${resourceId} => faild: `,
        e,
      )
    }
    return []
  }
}
