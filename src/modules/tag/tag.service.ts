import { TagType } from './../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { DeleteOneTagArgs } from '../../@generated/prisma-nestjs-graphql/tag/delete-one-tag.args'
import { Tag } from '../../@generated/prisma-nestjs-graphql/tag/tag.model'
import { FindManyTagArgs } from '../../@generated/prisma-nestjs-graphql/tag/find-many-tag.args'
import { TagCreateManyInput } from '../../@generated/prisma-nestjs-graphql/tag/tag-create-many.input'
import { PrismaService } from '../prisma/prisma.service'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { CreateTagInput } from './dto/create-tag.input'
import _ from 'lodash'
import { PRISMA_CHUNK_SIZE } from '../../common/constants/prisma.chunk.constant'
import { CloudverseTagKeyEnum } from '../../common/enums/cloudverse-tag-key.enum'
import { FindManyTagDto } from './dto/find-many-tag.dto'
import { DataFilterType } from '../../common/types/data-filter'
import {
  Prisma,
  CloudProvider,
  IntegrationType,
  Integration,
} from '@prisma/client'
import TagDataFilterTransform from '../../common/transforms/data-filter/tag-data-filter.transform'
import { SortOrder } from '../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import {
  CostExplorerClient,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
} from '@aws-sdk/client-cost-explorer'
import moment from 'moment'
import { RedisCacheUtils } from '@utils'
import { CACHE_KEY_ALL_TAGS } from '@common/constants/redis-cache-key.constants'
import { DURATION } from '@common/constants/time.constant'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'

@Injectable()
export class TagService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly redisCacheService: RedisCacheService,
  ) {}
  private readonly logger = new Logger(TagService.name)

  async syncDrlMasterTagMapping(
    orgId: number,
    opts?: {
      startDate?: string
      endDate?: string
      integrationId?: number
    },
  ) {
    let { startDate, endDate, integrationId } = opts

    if (!startDate || !endDate) {
      startDate = moment.utc().subtract(3, 'days').format('YYYY-MM-DD')
      endDate = moment.utc().format('YYYY-MM-DD')
    }
    const awsMasterAccount = await this.prisma.integration.findMany({
      where: {
        isDeleted: false,
        orgId,
        id: integrationId ? integrationId : undefined,
        integrationType: IntegrationType.MASTER,
        provider: CloudProvider.AWS,
      },
    })

    const [mapMasterTag, mapUnitHeadTag, mapUnitTag] = await Promise.all([
      this.fetchAwsCostGroupByProjectTag(
        awsMasterAccount,
        startDate,
        endDate,
        'Master_Tag',
      ),
      this.fetchAwsCostGroupByProjectTag(
        awsMasterAccount,
        startDate,
        endDate,
        'Unit_Head',
      ),
      this.fetchAwsCostGroupByProjectTag(
        awsMasterAccount,
        startDate,
        endDate,
        'Unit',
      ),
    ])

    const combinedMap = Object.keys(mapMasterTag).reduce((acc, key) => {
      acc[key] = {
        project: key,
        unit: mapUnitTag[key] || undefined,
        unitHead: mapUnitHeadTag[key] || undefined,
        masterTag: mapMasterTag[key] || undefined,
      }
      return acc
    }, {})
    // remove key in combinedMap that already exist in storedProject

    const tagCreateInput: Prisma.DrlMasterTagMappingCreateManyInput[] =
      Object.values(combinedMap).map(
        (item: {
          project: string
          unit?: string
          unitHead?: string
          masterTag?: string
        }) => {
          return {
            project: item.project,
            unit: item.unit,
            unit_head: item.unitHead,
            master_tag: item.masterTag,
          }
        },
      )

    const batchQuery = tagCreateInput.map((item) => {
      return this.prisma.drlMasterTagMapping.upsert({
        where: {
          project: item.project,
        },
        create: item,
        update: {
          master_tag: item.master_tag,
          unit: item.unit,
          unit_head: item.unit_head,
        },
      })
    })
    await this.prisma.$transaction(batchQuery)

    return tagCreateInput
  }

  async fetchAwsCostGroupByProjectTag(
    integrations: Integration[],
    startDate: string,
    endDate: string,
    tagToGroup: string,
  ): Promise<Record<string, string>> {
    const res = {}

    await Promise.all(
      integrations.map(async (integration) => {
        const credentials = await this.cloudAuthAwsService.getAwsCredentials(
          integration,
        )
        const input: GetCostAndUsageCommandInput = {
          TimePeriod: {
            Start: startDate,
            End: endDate,
          },
          Granularity: 'MONTHLY',
          Metrics: ['UnblendedCost'],
          GroupBy: [
            {
              Type: 'TAG',
              Key: 'Project',
            },
            {
              Type: 'TAG',
              Key: tagToGroup,
            },
          ],
          Filter: {
            Not: {
              Tags: {
                Key: tagToGroup,
                Values: [''],
              },
            },
          },
          NextPageToken: undefined,
        }
        const client = new CostExplorerClient({
          region: 'us-east-1',
          credentials,
        })
        do {
          const command = new GetCostAndUsageCommand(input)
          const result = await client.send(command)

          const { ResultsByTime } = result

          ResultsByTime.forEach((result) => {
            const { Groups } = result
            Groups.forEach((group) => {
              const { Keys } = group
              const [project, tagKeyToMap] = Keys
              const projectTag = project.split('$')[1]
              const tagToMap = tagKeyToMap.split('$')[1]
              res[projectTag] = tagToMap
            })
          })
          input.NextPageToken = result.NextPageToken
        } while (input.NextPageToken)
      }),
    )
    return res
  }

  async create(createTagInput: CreateTagInput) {
    try {
      return await this.prisma.tag.create({
        data: createTagInput,
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async createMany(tags: TagCreateManyInput[]) {
    try {
      const CHUNK_SIZE = process.env.PRISMA_CHUNK_SIZE
        ? Number(process.env.PRISMA_CHUNK_SIZE)
        : 50000
      const promiseArray = _.chunk(tags, CHUNK_SIZE).map((data) =>
        this.prisma.tag.createMany({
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
        this.logger.log(`${totalCount}/${tags.length} tags created.`)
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

  async findAll(dto: FindManyTagArgs): Promise<Tag[]> {
    const { where } = dto
    try {
      return await this.prisma.tag.findMany({
        ...dto,
        where: {
          ...where,
        },
        include: {
          tagMapping: {
            include: {
              resourceData: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async remove(dto: DeleteOneTagArgs): Promise<Tag> {
    const { where } = dto
    try {
      return await this.prisma.tag.delete({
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

  async getSumDataMapingByPolicy(policies: number[]): Promise<any[]> {
    const tags = await this.findAll({
      where: {
        type: {
          equals: TagType.SERVICE_CATEGORY,
        },
        OR: policies.map((id) => ({
          value: {
            endsWith: `policy-${id}`,
          },
        })),
      },
    })

    const dataByPolicy = []
    for (const tag of tags) {
      const { value, tagMapping } = tag
      const arr = value.split('-')
      const policyId = Number.parseInt(arr[arr.length - 1])

      const index = dataByPolicy.findIndex((dp) => dp.policyId === policyId)
      if (index < 0) {
        dataByPolicy.push({
          policyId,
          dataMapping: tagMapping,
        })
      } else {
        dataByPolicy[index].dataMapping = _.unionBy(
          dataByPolicy[index].dataMapping,
          tagMapping,
          'resourceDataId',
        )
      }
    }

    return dataByPolicy.map((item) => ({
      id: item.policyId,
      count: item?.dataMapping?.length || 0,
      data: item?.dataMapping || [],
    }))
  }

  async findAllKeyValue(orgId: number): Promise<string[]> {
    const cacheKey = RedisCacheUtils.buildKey(CACHE_KEY_ALL_TAGS, orgId)
    let cachedValue = null

    try {
      cachedValue = await this.redisCacheService.get(cacheKey)
      if (cachedValue) {
        return cachedValue
      }
    } catch (e) {
      this.logger.error(
        `Cache get failed, falling back to database:  ${JSON.stringify(e)}`,
      )
    }

    const data = await this.prisma.tag.findMany({
      where: {
        isDeleted: false,
        orgId,
        OR: [{ key: { not: '' } }, { value: { not: '' } }],
      },
      select: {
        key: true,
        value: true,
      },
    })

    const result = [
      ...new Set(
        data.flatMap(({ key, value }) =>
          [key, value].filter((item) => item !== ''),
        ),
      ),
    ]

    try {
      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._5_MIN_S,
      })
    } catch (e) {
      this.logger.error(`Cache set failed:  ${JSON.stringify(e)}`)
    }

    return result
  }

  async listTagFilterByOrg(
    orgId: number,
    query: FindManyTagDto = {},
  ): Promise<DataFilterType[]> {
    const { searchValue } = query
    const rawQuery = Prisma.sql`
      SELECT DISTINCT t."id"
          FROM cloud_provider_driver.tag t
          LEFT JOIN (
            SELECT DISTINCT tm."tagId"
            FROM cloud_provider_driver.tag_mapping tm
            WHERE tm."resourceDataId" IN (
              SELECT "id" FROM cloud_provider_driver.resource_data rd  WHERE rd."isDeleted"  = false
            )
          ) AS "TM" ON t."id" = "TM"."tagId"
          LEFT JOIN (
            SELECT DISTINCT lm."tagId"
            FROM cloud_provider_driver.label_mapping lm
            WHERE lm."containerNamespaceId" IN (
              SELECT cn."id" FROM cloud_provider_driver.container_namespace cn  WHERE cn."isDeleted" = false
            )
            OR lm."containerPodId"  IN (
              SELECT cp.id  FROM cloud_provider_driver.container_pod cp  WHERE cp."isDeleted"  = false
            )
          ) AS "LM" ON t."id" = "LM"."tagId"
      where t."orgId" = ${orgId} and ("TM"."tagId" IS NOT NULL OR "LM"."tagId" IS NOT null)`
    const tagIds: { id: number }[] = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<any>>(rawQuery)
    try {
      const query = {
        where: {
          AND: [
            {
              orgId,
              isDeleted: false,
              type: {
                in: [TagType.AUTO_DISCOVERY, TagType.USER_DEFINE],
              },
              value: {
                startsWith: searchValue || '',
              },
              id: {
                in: tagIds.map((item) => item.id),
              },
            },
            {
              key: {
                notIn: [...Object.values(CloudverseTagKeyEnum)],
              },
            },
          ],
        },
        select: {
          id: true,
          value: true,
          key: true,
          tagMapping: {
            select: {
              id: true,
            },
          },
          labelMapping: {
            select: {
              id: true,
            },
          },
        },
        orderBy: {
          key: SortOrder.asc,
        },
      }

      const tags = await this.prisma.tag.findMany(query)
      const tagTransformInputs = tags.filter(
        (i) => i.tagMapping?.length > 0 || i.labelMapping?.length > 0,
      )
      return TagDataFilterTransform(tagTransformInputs)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findOrCreateTag(
    orgId: number,
    key: string,
    value: string,
    provider: CloudProvider,
  ): Promise<number> {
    // Attempt to find an existing tag
    const existingTag = await this.prisma.tag.findUnique({
      where: {
        UQ_Tag_OrgId_Provider_Type_Key_Value: {
          orgId,
          type: TagType.AUTO_DISCOVERY,
          provider,
          key,
          value,
        },
      },
    })

    // If the tag exists, return its ID
    if (existingTag) {
      return existingTag.id
    }

    // If the tag does not exist, create a new one
    const createdTag = await this.prisma.tag.create({
      data: {
        orgId,
        key,
        value,
        type: TagType.AUTO_DISCOVERY,
      },
    })

    // Return the new tag's ID
    return createdTag.id
  }
}
