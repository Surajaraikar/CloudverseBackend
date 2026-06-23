import { Injectable, InternalServerErrorException } from '@nestjs/common'
import {
  CloudProvider,
  Integration,
  IntegrationMethod,
  Prisma,
} from '@prisma/client'
import { DeleteOneIntegrationArgs } from '../../../src/@generated/prisma-nestjs-graphql/integration/delete-one-integration.args'
import { FindFirstIntegrationArgs } from '../../../src/@generated/prisma-nestjs-graphql/integration/find-first-integration.args'
import { FindManyIntegrationArgs } from '../../../src/@generated/prisma-nestjs-graphql/integration/find-many-integration.args'
import { FindUniqueIntegrationArgs } from '../../../src/@generated/prisma-nestjs-graphql/integration/find-unique-integration.args'
import { LIST_RESOURCE_CATEGORY_DISPLAY } from '../../../src/common/constants/resource-type.constant'
import { GcpConfigsInterface } from '../../../src/common/interfaces/gcp-configs.interface'
import { CloudAuthService } from '../../../src/modules/cloud-auth/cloud-auth.service'
import { CreateIntegrationInput } from '../../../src/modules/integrations/dto/create-integration.input'
import { PrismaService } from '../../../src/modules/prisma/prisma.service'

@Injectable()
export class IntegrationHelper {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudAuthService: CloudAuthService,
  ) {}

  async create(
    orgId: number,
    userId: number,
    dto: CreateIntegrationInput,
  ): Promise<Integration> {
    const { integrationMethod } = dto

    // Get new data transfer object by integration method
    const newDto =
      integrationMethod === IntegrationMethod.USER_IDENTITY
        ? await this.getUserIdentityParams(dto)
        : await this.getAdminIdentityParams(dto)

    try {
      return await this.prisma.integration.create({
        data: {
          ...newDto,
          orgId,
          userId,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async findAll(dto: FindManyIntegrationArgs): Promise<Integration[]> {
    try {
      return await this.prisma.integration.findMany({
        ...dto,
        include: {
          _count: {
            select: {
              jobInfo: true,
            },
          },
          jobInfo: {
            where: {
              resourceType: {
                is: {
                  category: {
                    name: {
                      in: LIST_RESOURCE_CATEGORY_DISPLAY,
                    },
                  },
                },
              },
            },
            include: {
              resourceType: true,
              _count: {
                select: {
                  resourceData: true,
                },
              },
            },
            orderBy: {
              resourceTypeId: 'asc',
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async findOne(dto: FindFirstIntegrationArgs): Promise<Integration> {
    try {
      return await this.prisma.integration.findFirst({
        ...dto,
        include: {
          _count: {
            select: {
              jobInfo: true,
            },
          },
          jobInfo: {
            where: {
              resourceType: {
                is: {
                  category: {
                    name: {
                      in: LIST_RESOURCE_CATEGORY_DISPLAY,
                    },
                  },
                },
              },
            },
            include: {
              resourceType: true,
              _count: {
                select: {
                  resourceData: true,
                },
              },
            },
            orderBy: {
              resourceTypeId: 'asc',
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async findUnique(dto: FindUniqueIntegrationArgs): Promise<Integration> {
    try {
      return await this.prisma.integration.findUnique({
        ...dto,
        include: {
          _count: {
            select: {
              jobInfo: true,
            },
          },
          jobInfo: {
            where: {
              resourceType: {
                is: {
                  category: {
                    name: {
                      in: LIST_RESOURCE_CATEGORY_DISPLAY,
                    },
                  },
                },
              },
            },
            include: {
              resourceType: true,
              _count: {
                select: {
                  resourceData: true,
                },
              },
            },
            orderBy: {
              resourceTypeId: 'asc',
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async remove(dto: DeleteOneIntegrationArgs): Promise<Integration> {
    try {
      return await this.prisma.integration.delete({
        ...dto,
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async removeAll(): Promise<Prisma.BatchPayload> {
    try {
      return await this.prisma.integration.deleteMany({})
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getUserIdentityParams(
    dto: CreateIntegrationInput,
  ): Promise<CreateIntegrationInput> {
    const { provider, credentials } = dto
    let { cloudIdentity } = dto

    /**
     * Start - Get cloud identity, variant,
     */
    switch (provider) {
      case CloudProvider.AWS: {
        // Get cloudIdentity by secret key
        cloudIdentity = await this.cloudAuthService.getIdentity(
          provider,
          credentials,
        )
        break
      }

      case CloudProvider.GCP: {
        const { projectId } = dto.variant as GcpConfigsInterface
        cloudIdentity = projectId
        break
      }

      case CloudProvider.DO: {
        // Get cloudIdentity by access token
        cloudIdentity = await this.cloudAuthService.getIdentity(
          provider,
          credentials,
        )
        break
      }
      default:
        break
    }
    /**
     * End - Get cloud identity, variant
     */

    return { ...dto, credentials, cloudIdentity }
  }

  private getAdminIdentityParams(
    dto: CreateIntegrationInput,
  ): CreateIntegrationInput {
    const { provider, credentials, variant } = dto
    let { cloudIdentity } = dto

    /**
     * Start - Get cloud identity, variant,
     */
    switch (provider) {
      case CloudProvider.AWS:
        break

      case CloudProvider.GCP: {
        const { projectId } = variant as GcpConfigsInterface
        cloudIdentity = projectId
        break
      }

      case CloudProvider.DO:
        break
      default:
        break
    }
    /**
     * End - Get cloud identity, variant
     */

    return { ...dto, credentials, cloudIdentity, variant }
  }
}
