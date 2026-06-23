import { Logger } from '@nestjs/common'

namespace TimerUtils {
  const logger = new Logger('TimerUtils')
  const defaultMaxRetries = process.env.MAX_RETRIES
    ? Number(process.env.MAX_RETRIES)
    : 4

  const defaultDelay = process.env.DEFAULT_DEPLAY_TIME
    ? Number(process.env.DEFAULT_DEPLAY_TIME)
    : 10000

  export const sleep = (time: number) => {
    return new Promise((resolve) =>
      setTimeout(() => {
        resolve(true)
      }, time || 20000),
    )
  }

  export const retry = async (
    func,
    maxRetries: number = defaultMaxRetries,
    delay: number = defaultDelay,
  ) => {
    let retries = 0
    while (retries < maxRetries) {
      try {
        return await func()
      } catch (error) {
        logger.error(
          `Error fetching data (retry ${retries + 1}/${maxRetries}): ${error}`,
          error?.stack,
        )
        retries++
        if (retries < maxRetries) {
          logger.log(`Retrying in ${delay / 1000} seconds...`)
          await new Promise((resolve) => setTimeout(resolve, delay))
        } else {
          throw error
        }
      }
    }
    throw new Error(
      `Max retries (${maxRetries}) exceeded. Unable to fetch data.`,
    )
  }
}

export default TimerUtils
