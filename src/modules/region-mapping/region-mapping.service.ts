import { FindManyRegionMappingArgs } from '../../@generated/prisma-nestjs-graphql/region-mapping/find-many-region-mapping.args'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { PrismaService } from '../prisma/prisma.service'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import { ArrayUtils, RedisCacheUtils } from '../../utils'

@Injectable()
export class RegionMappingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  private readonly logger = new Logger(RegionMappingService.name)
  private readonly SERVICE_NAME = RegionMappingService.name

  async findAll(dto: FindManyRegionMappingArgs) {
    /**
     * Start - Check Cache
     */

    // Build a redis key
    const redisKey = RedisCacheUtils.buildKey(
      this.SERVICE_NAME,
      this.findAll.name,
    )

    let cacheData = await this.redisCacheService.get(redisKey)

    if (!cacheData) {
      try {
        cacheData = await this.prisma.regionMapping.findMany({
          where: { isDeleted: false },
        })
        await this.redisCacheService.set(redisKey, cacheData)
      } catch (e) {
        throw new InternalServerErrorException(e)
      }
    }

    // Check cache condition
    if (ArrayUtils.isEmpty(Object.keys(dto))) {
      return cacheData
    }
    /**
     * End - Check Cache
     */

    try {
      const { where } = dto
      return await this.prisma.regionMapping.findMany({
        ...dto,
        where: {
          isDeleted: false,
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

  async createMany(data) {
    try {
      await this.prisma.regionMapping.createMany({
        data,
        skipDuplicates: true,
      })

      return {
        message: 'Seed Region Mapping Success!',
      }
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
