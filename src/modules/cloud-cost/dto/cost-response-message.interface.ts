import { QueueResponseMessageInterface } from '../../queue/dto/queue-response-message.interface'

export interface CostResponseMessageInterface
  extends QueueResponseMessageInterface {
  runAt: Date
  orgId: number
}
