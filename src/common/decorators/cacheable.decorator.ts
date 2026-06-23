import { Injectable } from '@nestjs/common'
import { RedisCacheUtils } from '@utils'

interface CacheableOptions {
  prefix?: string
  ttl?: number // second

  // to create cache key
  useParams?: number[] | string[]
}

export function Cacheable(options: CacheableOptions = {}) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const originalMethod = descriptor.value

    descriptor.value = async function (...args: any[]) {
      const redisCacheService =
        this.redisCacheService || this.cacheService || this.cache
      const logger = this.logger

      if (!redisCacheService) {
        return originalMethod.apply(this, args)
      }

      const cacheKey = generateCacheKey(args, options)

      try {
        const cachedResult = await redisCacheService.get(cacheKey)
        if (cachedResult !== undefined && cachedResult !== null) {
          return restoreDateTimeObjects(cachedResult)
        }

        const result = await originalMethod.apply(this, args)

        const ttl = options.ttl || 300

        // Transform data before set
        await redisCacheService.set(cacheKey, prepareDateTimeForCache(result), {
          ttl,
        })

        return result
      } catch (error) {
        logger?.error('Cache error:', error)
        return originalMethod.apply(this, args)
      }
    }

    return descriptor
  }
}

function generateCacheKey(args: any[], options: CacheableOptions): string {
  let keyParts: any[] = []

  // Add prefix
  if (options.prefix) {
    keyParts.push(options.prefix)
  }

  // create key from params
  const paramsToUse = getParamsForKey(args, options.useParams)

  if (paramsToUse.length > 0) {
    keyParts.push(...paramsToUse)
  }

  return RedisCacheUtils.buildKey(...keyParts)
}

function getParamsForKey(args: any[], useParams?: number[] | string[]): any[] {
  if (!useParams) {
    return args.map((arg) => serializeForKey(arg))
  }

  if (Array.isArray(useParams)) {
    if (typeof useParams[0] === 'number') {
      // use index of params
      return (useParams as number[])
        .map((index) => args[index])
        .filter((arg) => arg !== undefined)
        .map((arg) => serializeForKey(arg))
    } else {
      // use property name (for object params)
      return (useParams as string[])
        .map((paramPath) => {
          return extractValueFromPath(args, paramPath)
        })
        .filter((val) => val !== undefined)
        .map((val) => serializeForKey(val))
    }
  }

  return args.map((arg) => serializeForKey(arg))
}

function extractValueFromPath(args: any[], paramPath: string): any {
  const parts = paramPath.split('.')

  // First part should be index (like '0', '1')
  const index = parseInt(parts[0])

  if (isNaN(index) || !args[index]) {
    return undefined
  }

  let value = args[index]

  // Navigate through the path
  for (let i = 1; i < parts.length; i++) {
    if (value && typeof value === 'object' && value[parts[i]] !== undefined) {
      value = value[parts[i]]
    } else {
      return undefined
    }
  }

  return value
}

function serializeForKey(value: any): string {
  if (value === null || value === undefined) {
    return 'null'
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return String(value)
  }

  if (value instanceof Date) {
    return value.toISOString()
  }

  if (typeof value === 'object') {
    try {
      // Create a sorted object to ensure consistent key generation
      const sortedObj = sortObjectKeys(value)
      return JSON.stringify(sortedObj)
    } catch (error) {
      console.warn('Failed to serialize object for cache key:', error)
      return 'object'
    }
  }

  return String(value)
}

function sortObjectKeys(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => sortObjectKeys(item))
  }

  if (typeof obj === 'object') {
    const sorted = {}
    const keys = Object.keys(obj).sort()
    for (const key of keys) {
      sorted[key] = sortObjectKeys(obj[key])
    }
    return sorted
  }

  return obj
}

function prepareDateTimeForCache(data: any): any {
  if (data === null || data === undefined) {
    return data
  }

  if (data instanceof Date) {
    return {
      __isDate: true,
      value: data.toISOString(),
    }
  }

  if (Array.isArray(data)) {
    return data.map((item) => prepareDateTimeForCache(item))
  }

  if (typeof data === 'object') {
    const result = {}
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        result[key] = prepareDateTimeForCache(data[key])
      }
    }
    return result
  }

  return data
}

function restoreDateTimeObjects(data: any): any {
  if (data === null || data === undefined) {
    return data
  }

  if (typeof data === 'object' && data.__isDate) {
    return new Date(data.value)
  }

  if (Array.isArray(data)) {
    return data.map((item) => restoreDateTimeObjects(item))
  }

  if (typeof data === 'object') {
    const result = {}
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        result[key] = restoreDateTimeObjects(data[key])
      }
    }
    return result
  }

  return data
}
