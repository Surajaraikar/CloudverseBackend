import { CloudProvider } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'

export interface ISyncFactory {
  getCloudService(name: string, provider: CloudProvider): CloudResourceInterface
}
