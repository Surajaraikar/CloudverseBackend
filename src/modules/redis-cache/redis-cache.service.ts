import { CACHE_MANAGER, Inject, Injectable, Logger } from '@nestjs/common'
import { CachingConfig } from 'cache-manager'
import { CacheManagerRedisStore } from 'cache-manager-redis-store'

import RedisCache = CacheManagerRedisStore.RedisCache
import { RedisClient } from 'redis'

@Injectable()
export class RedisCacheService {
  private readonly logger = new Logger(RedisCacheService.name)
  private readonly client: RedisClient

  constructor(@Inject(CACHE_MANAGER) private cacheManager: RedisCache) {
    const client = cacheManager.store.getClient()
    this.client = client

    client.on('connect', () => {
      this.logger.log('Client connected to redis...')
    })

    client.on('end', () => {
      this.logger.warn('Client disconnected from redis')
    })

    client.on('ready', () => {
      this.logger.log('Client connected to redis and ready to use...')
    })

    client.once('reconnecting', () => {
      this.logger.log('Client reconnecting...')
    })

    client.on('error', (err) => {
      this.logger.error(err)
    })
  }

  public async get<T = any>(key: string): Promise<T> {
    const value = await this.cacheManager.get<T>(key)
    return value
  }

  public async set<T = any>(
    key: string,
    value: T,
    options?: CachingConfig,
  ): Promise<T> {
    const status = await this.cacheManager.set(key, value, options)
    return status
  }

  public async del(key: string): Promise<any> {
    const status = await this.cacheManager.del(key)
    return status
  }

  public async mget<T = any>(keys: string[]): Promise<T[]> {
    const values = await this.cacheManager.store.mget<T>(keys)
    return values
  }

  public async mdel(keyPattern: string): Promise<void> {
    const keys = (await this.client.keys(keyPattern)) as unknown as string[]

    if (keys?.length) {
      await this.client.unlink(keys)
      this.logger.log(`Clear cache for keys: ${keys.join(',')}`)
    }
  }
}
