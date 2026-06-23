import { Injectable, Logger } from '@nestjs/common'
import {
  Flow,
  ListedFlow,
  MediaConnectClient,
  ListFlowsCommand,
  DescribeFlowCommand,
} from '@aws-sdk/client-mediaconnect'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaConnectRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'

export interface AwsPlatformElementalMediaConnectFlowInterface
  extends ListedFlow,
    Partial<
      Pick<Flow, 'Outputs' | 'Sources' | 'Entitlements' | 'VpcInterfaces'>
    > {}

export type AwsPlatformElementalMediaConnectFlowDetailsInterface = Flow

@Injectable()
export class AwsElementalMediaConnectFlowService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaConnectFlowInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaConnectFlowInterface>
  > {
    const { credentials, orgId, id, name } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const data = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    const errorMessages = []
    const listRegionsSyncSuccess: string[] = []

    for (const region of AwsMediaConnectRegions) {
      this.logger.log(`[${orgId}] Region ID => ${region}`)
      try {
        const records = await this.listFlowsByRegion(
          region,
          decryptedCredentials,
        )

        listRegionsSyncSuccess.push(region)
        data.push(...records)
      } catch (e) {
        errorMessages.push({
          [region]: e.message,
        })
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
        )
      }
    }
    this.logger.log(
      `[${orgId}] Total Current Elemental MediaConnect Flow => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaConnect Flow orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      syncStatus,
      cloudData: data,
      regions: listRegionsSyncSuccess,
    }
  }

  private async listFlowsByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaConnectFlowInterface[]> {
    const client = new MediaConnectClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaConnectFlowInterface[] = []
    let nextToken: string | undefined

    do {
      const cmd = new ListFlowsCommand({
        NextToken: nextToken,
      })
      const { Flows, NextToken } = await client.send(cmd)
      nextToken = NextToken
      data.push(...Flows)
    } while (nextToken)

    for (const flow of data) {
      const { Entitlements, Outputs, Sources, VpcInterfaces } =
        await this.describeFlow(client, flow.FlowArn)
      flow.Entitlements = Entitlements
      flow.Outputs = Outputs
      flow.Sources = Sources
      flow.VpcInterfaces = VpcInterfaces
    }

    return data
  }

  private async describeFlow(
    client: MediaConnectClient,
    flowArn: string,
  ): Promise<AwsPlatformElementalMediaConnectFlowDetailsInterface> {
    const cmd = new DescribeFlowCommand({ FlowArn: flowArn })
    const { Flow } = await client.send(cmd)
    return Flow
  }

  private logger = new Logger(AwsElementalMediaConnectFlowService.name)
}
