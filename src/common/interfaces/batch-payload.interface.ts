import { TaggingOutputInterface } from './tagging-output.interface'
export interface BatchPayload {
  count: number
  tags?: TaggingOutputInterface[]
}
