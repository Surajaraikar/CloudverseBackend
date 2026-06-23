import { registerEnumType } from '@nestjs/graphql'

export enum ResourceDataState {
  BOUND= 'BOUND',
  UNBOUND= 'UNBOUND',
  OUT_OF_SYNC = 'OUT_OF_SYNC',
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  STOPPING = 'STOPPING',
  STOPPED = 'STOPPED',
  PROCESSING = 'PROCESSING',
  DELETED = 'DELETED',
  SUSPENDING = 'SUSPENDING',
  SUSPENDED = 'SUSPENDED',
  UNKNOWN = 'UNKNOWN',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ENABLED = 'ENABLED',
  DISABLED = 'DISABLED',
}

registerEnumType(ResourceDataState, {
  name: 'ResourceDataState',
  description: undefined,
})
