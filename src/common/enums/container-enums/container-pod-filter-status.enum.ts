import { registerEnumType } from '@nestjs/graphql'

export enum ClusterPodFilterStatus {
  'SCHEDULED' = 'SCHEDULED',
  'UNSCHEDULED' = 'UNSCHEDULED',
}

registerEnumType(ClusterPodFilterStatus, {
  name: 'ClusterPodFilterStatus',
  description: 'Cluster Pod Filter Status',
})
