import { client } from '@datadog/datadog-api-client'

namespace DatadogUtils {
  export const createDatadogConfiguration = (
    site: string,
    apiKey: string,
    applicationKey: string,
  ): client.Configuration => {
    const configurationOpts = {
      authMethods: {
        apiKeyAuth: apiKey,
        appKeyAuth: applicationKey,
      },
    }

    const configuration = client.createConfiguration(configurationOpts)

    configuration.setServerVariables({
      site,
    })

    return configuration
  }
}

export default DatadogUtils
