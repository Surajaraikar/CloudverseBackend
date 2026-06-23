import { Tag } from '@aws-sdk/client-ec2'
import {
  DomainSummary,
  ListDomainsCommand,
  ListTagsForDomainCommand,
  Route53DomainsClient,
} from '@aws-sdk/client-route-53-domains'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { ArrayUtils } from '@utils'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { GetAwsDomainDto } from './dto/get-domain.dto'

@Injectable()
export class AwsDomainService
  implements CloudApiMethodsInterface<DomainSummary>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsDomainService.name)
  async fetchAll(integration: Integration): Promise<DomainSummary[]> {
    const { id, orgId, credentials } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let Domains = []
    try {
      Domains = await this.getAwsDomainsByRegion(
        credentials as CipherData,
        AwsRegions[0],
      )

      this.logger.log(`[${orgId}] Total Current Domain => ${Domains.length}`)
    } catch (e) {
      throw new InternalServerErrorException(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_DOMAIN} integrationId ${id}: ${e.message}`,
      )
    }

    return Domains
  }

  private async getAwsDomainsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DomainSummary[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new Route53DomainsClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsDomains(client, [])
  }

  private async getAwsDomains(
    client: Route53DomainsClient,
    results: DomainSummary[],
    marker?: string,
  ): Promise<DomainSummary[]> {
    const dto = new GetAwsDomainDto(marker)
    const command = new ListDomainsCommand(dto.toAwsParams())
    try {
      const { Domains, NextPageMarker } = await client.send(command)

      if (!ArrayUtils.isEmpty(Domains)) {
        for (const domain of Domains) {
          const customDomain = domain as unknown as any
          const tags = await this.getAwsTagForDomainByName(
            client,
            domain.DomainName,
          )
          customDomain.Tags = tags
          results = [...results, customDomain]
        }
      }
      if (NextPageMarker) {
        return await this.getAwsDomains(client, results, NextPageMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagForDomainByName(
    client: Route53DomainsClient,
    domainName: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForDomainCommand({
      DomainName: domainName,
    })
    try {
      const { TagList } = await client.send(command)
      return TagList
    } catch (e) {
      this.logger.warn(
        `Get tag for aws route 53 domain name ${domainName} => faild: `,
        e,
      )
    }
    return []
  }
}
