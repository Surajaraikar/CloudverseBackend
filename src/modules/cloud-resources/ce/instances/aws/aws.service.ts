import {
  DescribeInstancesCommand,
  EC2Client,
  Instance,
  InstanceStateChange,
  RunInstancesCommand,
  StartInstancesCommand,
  StopInstancesCommand,
  TerminateInstancesCommand,
} from '@aws-sdk/client-ec2'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AwsRegions } from '../../../../../common/constants/region.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { ArrayUtils } from '../../../../../utils'
import { SecurityService } from '../../../../security/security.service'
import { CreateAwsCeInstanceDto } from './dto/create-aws-ce-instance.dto'
import { DeleteAwsCeInstanceDto } from './dto/delete-aws-ce-instance.dto'
import { FindOneAwsCeInstanceDto } from './dto/find-one-aws-ce-instance'
import { GetInstancesDto } from './dto/get-instances.dto'
import { StartAwsCeInstanceDto } from './dto/start-aws-ce-instance.dto'
import { StopAwsCeInstanceDto } from './dto/stop-aws-ce-instance.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeInstanceService
  implements CloudApiMethodsInterface<Instance>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsCeInstanceService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Instance>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudInstances = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const instances = await this.getAwsCeInstancesByRegion(
            credentials as CipherData,
            region,
          )
          listRegionSyncSuccess.push(region)
          cloudInstances = [...cloudInstances, ...instances]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Instance => ${cloudInstances.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAILED_TO_SYNC_INTEGRATION_ID}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Instance orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudInstances,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  async create(
    credentials: CipherData,
    dto: CreateAwsCeInstanceDto,
  ): Promise<Instance> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { region } = dto
    const client = new EC2Client({ region, credentials: decryptedCredentials })
    const params = new RunInstancesCommand(dto.toAwsParams())
    try {
      const response = await client.send(params)
      const { Instances } = response
      if (ArrayUtils.isEmpty(Instances))
        throw new Error(ErrorMessage.AWS_FAIL_TO_CREATE_INSTANCE)
      return Instances[0]
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AWS_FAIL_TO_CREATE_INSTANCE)
    }
  }

  async remove(
    credentials: CipherData,
    dto: DeleteAwsCeInstanceDto,
  ): Promise<InstanceStateChange> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { region } = dto
    const client = new EC2Client({ region, credentials: decryptedCredentials })
    const params = new TerminateInstancesCommand(dto.toAwsParams())
    try {
      const response = await client.send(params)
      const { TerminatingInstances } = response
      if (ArrayUtils.isEmpty(TerminatingInstances))
        throw new Error(ErrorMessage.AWS_FAIL_TO_DELETE_INSTANCE)
      return TerminatingInstances[0]
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.AWS_FAIL_TO_CREATE_INSTANCE,
      )
    }
  }

  async findOne(
    credentials: CipherData,
    dto: FindOneAwsCeInstanceDto,
  ): Promise<Instance> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { region } = dto
    const client = new EC2Client({ region, credentials: decryptedCredentials })
    const params = new DescribeInstancesCommand(dto.toAwsParams())
    try {
      const { Reservations } = await client.send(params)

      if (ArrayUtils.isEmpty(Reservations))
        throw new BadRequestException(
          ErrorMessage.AWS_FAIL_TO_DESCRIBE_INSTANCE,
        )

      const { Instances } = Reservations[0]

      if (ArrayUtils.isEmpty(Instances))
        throw new BadRequestException(
          ErrorMessage.AWS_FAIL_TO_DESCRIBE_INSTANCE,
        )

      return Instances[0]
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AWS_FAIL_TO_DESCRIBE_INSTANCE,
      )
    }
  }

  async start(
    credentials: CipherData,
    dto: StartAwsCeInstanceDto,
  ): Promise<InstanceStateChange> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { region } = dto
    const client = new EC2Client({ region, credentials: decryptedCredentials })
    const params = new StartInstancesCommand(dto.toAwsParams())
    try {
      const response = await client.send(params)
      const { StartingInstances } = response
      if (ArrayUtils.isEmpty(StartingInstances))
        throw new Error(ErrorMessage.AWS_FAIL_TO_START_INSTANCE)
      return StartingInstances[0]
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.AWS_FAIL_TO_START_INSTANCE,
      )
    }
  }

  async stop(
    credentials: CipherData,
    dto: StopAwsCeInstanceDto,
  ): Promise<InstanceStateChange> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { region } = dto
    const client = new EC2Client({ region, credentials: decryptedCredentials })
    const params = new StopInstancesCommand(dto.toAwsParams())
    try {
      const response = await client.send(params)
      const { StoppingInstances } = response
      if (ArrayUtils.isEmpty(StoppingInstances))
        throw new Error(ErrorMessage.AWS_FAIL_TO_STOP_INSTANCE)
      return StoppingInstances[0]
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.AWS_FAIL_TO_STOP_INSTANCE,
      )
    }
  }

  private async getAwsCeInstancesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Instance[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })

    return await this.recursivelyGetAwsInstances(client, [])
  }

  /**
   *
   * @param client
   * @param nextToken
   * @param results
   */
  private async recursivelyGetAwsInstances(
    client: EC2Client,
    results: Instance[],
    nextToken?: string,
  ): Promise<Instance[]> {
    const dto = new GetInstancesDto(nextToken)
    const command = new DescribeInstancesCommand(dto.toAwsParams())
    try {
      const { Reservations, NextToken } = await client.send(command)
      if (!ArrayUtils.isEmpty(Reservations)) {
        Reservations.forEach((reservation) => {
          const { Instances } = reservation
          results = [...results, ...Instances]
        })
      }
      if (NextToken) {
        return await this.recursivelyGetAwsInstances(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
