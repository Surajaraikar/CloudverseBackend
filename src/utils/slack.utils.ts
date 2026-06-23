import axios from 'axios'

namespace SlackUtils {
  export const sendMessage = (webhookUrl, payload = {}) => {
    axios.post(webhookUrl, payload, {}).catch(function (error) {
      // ? Don't use nestjs/nest-pino Logger due to looping issue
      // eslint-disable-next-line no-console
      console.error({ error, webhookUrl, payload: JSON.stringify(payload) })
    })
  }
}

export default SlackUtils
