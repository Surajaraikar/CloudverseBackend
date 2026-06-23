import { TagInterface } from './tag.interface'
import { ResourceData } from '@prisma/client'

export interface ResourceDataTransformedInterface extends ResourceData {
  cost?: number
  tags?: [TagInterface]
}
