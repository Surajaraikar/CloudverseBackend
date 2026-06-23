import { registerEnumType } from '@nestjs/graphql'

export enum ServiceAnomalyStatus {
  NEW = 'NEW',
  INVESTIGATING = 'INVESTIGATING',
  RESOLVED = 'RESOLVED',
  NO_ACTION_REQUIRED = 'NO_ACTION_REQUIRED'
}

registerEnumType(ServiceAnomalyStatus, {
  name: 'ServiceAnomalyStatus',
  description: 'Status of service anomaly investigation',
}) 