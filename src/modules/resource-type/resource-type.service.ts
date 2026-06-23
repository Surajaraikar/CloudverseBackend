import { FindManyResourceTypeArgs } from '../../@generated/prisma-nestjs-graphql/resource-type/find-many-resource-type.args'
import { PrismaService } from '../prisma/prisma.service'
import { Injectable, InternalServerErrorException } from '@nestjs/common'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { CreateResourceTypeInput } from './dto/create-resource-type.input'
import { ResourceTypeEnum } from '../../common/enums/resource-types.enum'
import { LIST_RESOURCE_TYPE_DISPLAY } from '../../common/constants/resource-type.constant'

@Injectable()
export class ResourceTypeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateResourceTypeInput) {
    try {
      const { name, categoryId } = dto
      return await this.prisma.resourceType.create({
        data: {
          name,
          categoryId,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findAll(dto: FindManyResourceTypeArgs) {
    const { where } = dto
    try {
      return await this.prisma.resourceType.findMany({
        where: {
          ...where,
        },
        orderBy: [{ id: 'asc' }],
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findResourceTypesDashboard(dto: FindManyResourceTypeArgs) {
    const { where } = dto
    try {
      return await this.prisma.resourceType.findMany({
        where: {
          ...where,
          name: {
            in: LIST_RESOURCE_TYPE_DISPLAY,
          },
        },
        orderBy: [{ id: 'asc' }],
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findByName(name: ResourceTypeEnum) {
    try {
      return await this.prisma.resourceType.findFirst({
        where: {
          name,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
