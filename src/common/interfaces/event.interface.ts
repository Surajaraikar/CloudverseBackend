import amqplib from 'amqplib'

export interface IEventPublish {
  exchange: string
  queue?: string
  message?: IEventDataPublish | IEventUpdateCostPublish
  routingKey?: string
  options?: amqplib.Options.Publish
}

export interface IEventDataPublish {
  correlationId?: string | number
  organizationId?: number
  userId?: number
  data?: any
}

export interface IEventUpdateCostPublish {
  orgId?: number
}
