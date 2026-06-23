namespace RedisCacheUtils {
  export const buildKey = (...args): string => {
    const str = args.reduce((res, cur) => `${res}_${String(cur)}`, '')

    return `${process.env.APP_NAME || 'APP_NAME'}_${str}`
      .toUpperCase()
      .replace(/-/g, '_')
      .replace(/"/g, '')
  }
}

export default RedisCacheUtils
