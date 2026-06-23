import { TagInterface } from './tag.interface'
import { ResourceData } from '@prisma/client'

export interface ResourceDataCostInterface extends ResourceData {
  cost?: number
  tags?: [TagInterface]
}
