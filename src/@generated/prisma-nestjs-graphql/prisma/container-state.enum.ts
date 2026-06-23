import { registerEnumType } from '@nestjs/graphql'

export enum ContainerState {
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
}

registerEnumType(ContainerState, {
  name: 'ContainerState',
  description: undefined,
})
