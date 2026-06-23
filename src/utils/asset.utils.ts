import { Integration } from '@prisma/client'

namespace AssetUtils {
  export const getCloudId = (
    type: string,
    integration: Integration,
  ): string => {
    const { orgId, id, cloudIdentity } = integration
    return `${type}:${orgId}:${id}:${cloudIdentity}`
  }
}

export default AssetUtils
