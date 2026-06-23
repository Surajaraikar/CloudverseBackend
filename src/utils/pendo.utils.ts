import { Logger } from '@nestjs/common'

import { HttpUtils } from './index'
import { TrackEventInterface } from '@common/interfaces/pendo/track-event.interface'

const logger = new Logger('PendoUtils')

namespace PendoUtils {
  export const trackEvent = async (body: TrackEventInterface) => {
    logger.log(`Track Event Begin :: ${JSON.stringify(body)}`)
    try {
      const res = await HttpUtils.postJson(
        HttpUtils.buildUri(process.env.X_PENDO_API_URL, 'data', 'track'),
        body,
        {
          'x-pendo-integration-key': process.env.X_PENDO_INTEGRATION_KEY,
          'content-type': 'application/json',
        },
      )
      logger.log(`Track Event Success:: ${JSON.stringify(body)} - ${res}`)
    } catch (error) {
      logger.error(`Track Event Error! ${JSON.stringify(body)} - ${error}`)
    }
  }
}

export default PendoUtils
