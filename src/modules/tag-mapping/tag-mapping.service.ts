import { DeleteOneTagMappingArgs } from './../../@generated/prisma-nestjs-graphql/tag-mapping/delete-one-tag-mapping.args'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { TagMappingCreateManyInput } from '../../@generated/prisma-nestjs-graphql/tag-mapping/tag-mapping-create-many.input'
import { PrismaService } from '../prisma/prisma.service'
import { FindManyTagMappingArgs } from '../../@generated/prisma-nestjs-graphql/tag-mapping/find-many-tag-mapping.args'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import _ from 'lodash'
import { PRISMA_CHUNK_SIZE } from '../../common/constants/prisma.chunk.constant'
import { AllocateResourceToTagDto } from './dto/allocate-resource-to-tag.dto'
import { ProductAssetType, TagType } from '@prisma/client'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'

@Injectable()
export class TagMappingService {
  constructor(private readonly prisma: PrismaService) {}
  private readonly logger = new Logger(TagMappingService.name)

  async createMany(tagMappings: TagMappingCreateManyInput[]) {
    try {
      const CHUNK_SIZE = process.env.PRISMA_CHUNK_SIZE
        ? Number(process.env.PRISMA_CHUNK_SIZE)
        : 50000
      const promiseArray = _.chunk(tagMappings, CHUNK_SIZE).map((data) =>
        this.prisma.tagMapping.createMany({
          data,
          skipDuplicates: true,
        }),
      )
      let totalCount = 0
      for (
        let i = 0;
        i < promiseArray.length;
        i += PRISMA_CHUNK_SIZE.CREATE_MANY_PROMISE
      ) {
        const chunk = promiseArray.slice(
          i,
          i + PRISMA_CHUNK_SIZE.CREATE_MANY_PROMISE,
        )
        try {
          const res = await Promise.all(chunk)
          res.forEach((item) => {
            totalCount += item.count
          })
        } catch (e) {
          this.logger.error(
            `Error when query to create tag, error: ${JSON.stringify(e)}`,
          )
        }
        this.logger.log(
          `${totalCount}/${tagMappings.length} tags mapping created.`,
        )
      }

      return {
        count: totalCount,
      }
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findAll(dto: FindManyTagMappingArgs) {
    const { where } = dto
    try {
      return await this.prisma.tagMapping.findMany({
        ...dto,
        where: {
          AND: [
            {
              ...where,
            },
            {
              resourceData: {
                isDeleted: false,
              },
            },
          ],
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async remove(dto: DeleteOneTagMappingArgs) {
    const { where } = dto
    try {
      return await this.prisma.tagMapping.delete({
        ...dto,
        where: {
          ...where,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findAllByResourceIds(resourceIds: number[]) {
    try {
      return await this.prisma.tagMapping.findMany({
        where: {
          resourceDataId: {
            in: resourceIds,
          },
        },
        include: {
          tag: true,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async updateProductMappingByTagKeyValue(
    orgId: number,
    assetIds: number[],
    tagKey?: string,
    tagValue?: string,
  ) {
    const tagIdsResult = await this.prisma.tag.findMany({
      where: {
        key: tagKey,
        value: tagValue,
        orgId,
      },
      select: {
        id: true,
        type: true,
      },
    })

    const tagIds = tagIdsResult.map((tag) => tag.id)

    const tagFilterQuery =
      tagIds.length > 0
        ? `AND (${tagIds
            .map((id) => `pfr."values" @> '[${id}]'`)
            .join(' OR ')}) 
        `
        : ``

    const productIdToUpdateQuery = `
        SELECT
          DISTINCT (p.id),
          p."name"
        FROM
          platform_iam."ProductFilterRule" pfr
        LEFT JOIN platform_iam."ProductFilterScope" pfs 
              ON
          pfr."productFilterScopeId" = pfs.id
        LEFT JOIN platform_iam."Product" p
              ON
          p.id = pfs."productId"
        WHERE
          p."organizationId" = ${orgId}
          AND p."isDeleted" = FALSE
          AND pfr."type"::TEXT = '${ScopeTypeEnum.TAG}'
          AND pfr."operator"::TEXT = '${ScopeOperatorEnum.IS}'
          ${tagFilterQuery}
    `

    const productToUpdateResult = await this.prisma.$queryRawUnsafe<
      { id: number; name: string }[]
    >(productIdToUpdateQuery)

    const productMappingData = assetIds.flatMap((assetId) =>
      productToUpdateResult.map((product) => {
        return {
          orgId,
          productId: product.id,
          resourceDataId: assetId,
          assetType: ProductAssetType.ALLOCATED,
          percentValue: 100,
          productName: product.name,
        }
      }),
    )

    await this.prisma.productMapping.createMany({
      data: productMappingData,
      skipDuplicates: true,
    })
  }

  async allocateResourceToTag(
    orgId: number,
    dto: AllocateResourceToTagDto,
  ): Promise<boolean> {
    try {
      const { assetsIds, tagIds } = dto

      let key = undefined
      let value = undefined

      let allocatedTagId = undefined

      if (tagIds) {
        const tag = await this.prisma.tag.findFirst({
          select: {
            key: true,
            value: true,
          },
          where: {
            id: {
              in: tagIds,
            },
            orgId: orgId,
          },
        })
        key = tag.key
        value = tag.value
      } else {
        key = dto.key?.trim()
        value = dto.value?.trim()
      }

      const existedAllocatedTag = await this.prisma.tag.findFirst({
        select: {
          id: true,
        },
        where: {
          key: key,
          value: value,
          type: TagType.USER_DEFINE,
          orgId: orgId,
        },
      })

      if (existedAllocatedTag) {
        allocatedTagId = existedAllocatedTag.id
      } else {
        const allocatedTag = await this.prisma.tag.create({
          data: {
            key: key,
            value: value,
            type: TagType.USER_DEFINE,
            orgId: orgId,
          },
        })
        allocatedTagId = allocatedTag.id
      }

      if (allocatedTagId) {
        await this.prisma.tagMapping
          .createMany({
            data: assetsIds.map((assetId) => ({
              resourceDataId: assetId,
              tagId: allocatedTagId,
            })),
            skipDuplicates: true,
          })
          .catch((e) => {
            throw new InternalServerErrorException(
              e,
              ErrorMessage.DATABASE_QUERY_ERROR,
            )
          })

        await this.updateProductMappingByTagKeyValue(
          orgId,
          assetsIds,
          key,
          value,
        )
      } else {
        throw new InternalServerErrorException(
          ErrorMessage.DATABASE_QUERY_ERROR,
        )
      }

      return true
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
