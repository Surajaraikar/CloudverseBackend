import { JobInfoCreateManyInput } from '../../@generated/prisma-nestjs-graphql/job-info/job-info-create-many.input'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { Integration, JobInfo, Prisma, ResourceType } from '@prisma/client'
import { DeleteOneJobInfoArgs } from '../../@generated/prisma-nestjs-graphql/job-info/delete-one-job-info.args'
import { FindFirstJobInfoArgs } from '../../@generated/prisma-nestjs-graphql/job-info/find-first-job-info.args'
import { FindManyJobInfoArgs } from '../../@generated/prisma-nestjs-graphql/job-info/find-many-job-info.args'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { PrismaService } from '../prisma/prisma.service'
import { ResourceTypeService } from '../resource-type/resource-type.service'
import { ResourceTypeEnum } from '../../common/enums/resource-types.enum'
import { JobStatus } from '../../@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class JobInfoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly resourceTypeService: ResourceTypeService,
  ) {}

  async create(
    integration: Integration,
    resourceTypeName: ResourceTypeEnum,
  ): Promise<JobInfo> {
    const { id: integrationId } = integration

    const resourceType = await this.prisma.resourceType.findFirst({
      where: { name: resourceTypeName },
    })
    if (!resourceType)
      throw new BadRequestException('Resource type not found', resourceTypeName)

    // SET JOB NAME IN CONSTANT OR BY SCHEDULE
    return await this.prisma.jobInfo.upsert({
      where: {
        integrationId_resourceTypeId: {
          resourceTypeId: resourceType.id,
          integrationId,
        },
      },
      create: {
        name: 'SYNC_COST_MONTHLY',
        resourceTypeId: resourceType.id,
        integrationId,
        status: JobStatus.UNFINISHED,
      },
      update: {},
    })
  }

  async findAll(
    dto: FindManyJobInfoArgs,
    select?: Prisma.JobInfoSelect,
  ): Promise<any[]> {
    // Changed return type to be more flexible
    try {
      const findArgs: Prisma.JobInfoFindManyArgs = {
        ...dto,
        ...(select
          ? {
              select: {
                ...select,
                resourceType: true, // Ensure resourceType is always included when using select
              },
            }
          : {
              include: {
                resourceType: true,
              },
            }),
      }

      return await this.prisma.jobInfo.findMany(findArgs)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findOne(dto: FindFirstJobInfoArgs): Promise<JobInfo> {
    try {
      const jobInfo = await this.prisma.jobInfo.findFirst(dto)
      if (!jobInfo) throw new BadRequestException(ErrorMessage.JOB_NOT_FOUND)
      return jobInfo
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  //TODO: tmp
  async update(dto: any): Promise<JobInfo> {
    try {
      return await this.prisma.jobInfo.update(dto)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async remove(dto: DeleteOneJobInfoArgs): Promise<JobInfo> {
    try {
      return await this.prisma.jobInfo.delete(dto)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async createJobWithAllResourceTypes(integrationId: number) {
    try {
      const resourceTypes = await this.resourceTypeService.findAll({})

      // Build job info from resource type
      const jobInfos = resourceTypes.map((resourceType) => {
        return {
          integrationId,
          resourceTypeId: resourceType.id,
        }
      }) as unknown as JobInfoCreateManyInput

      await this.prisma.jobInfo.createMany({
        data: jobInfos,
        skipDuplicates: true,
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
