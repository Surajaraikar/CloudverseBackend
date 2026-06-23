import { DURATION } from '@common/constants/time.constant'

namespace MaterialziedViewUtils {
  const REFRESH_TIME = DURATION._1_HOUR_S
  export const refresh = async (
    redisClient,
    prisma,
    tableMV,
    ttl = REFRESH_TIME,
  ) => {
    const date = new Date().getTime()
    const cacheKey = `CACHE_MATERIALIZED_VIEW_${tableMV}`
    const value = await redisClient.get(cacheKey)
    const query = `REFRESH MATERIALIZED VIEW ${tableMV};`
    if (!value) {
      await prisma.connectMasterDB().$queryRawUnsafe(query)
      await redisClient.set(cacheKey, date, { ttl: ttl })
    }
  }
}

export default MaterialziedViewUtils
