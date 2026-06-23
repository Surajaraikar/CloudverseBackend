import { PendoTrackEventPropertyType } from '@common/types/pendo-track-event-property'

export interface TrackEventInterface {
  type: string
  event: string
  visitorId: string
  accountId: string
  timestamp: number
  properties: PendoTrackEventPropertyType
  context: object
}
