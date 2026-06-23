import { ContainerPod } from '@prisma/client'
import { StringUtils } from '../../../utils'
import { DataFilterType } from '../../types/data-filter'
import { ClusterPodFilterStatus } from '@common/enums/container-enums/container-pod-filter-status.enum'

export default function ContainerPodStateDataFilterTransform(
  data: ContainerPod[],
): DataFilterType[] {
  return data.map((i) => ({
    label: StringUtils.capitalize(
      i.isScheduled
        ? ClusterPodFilterStatus.SCHEDULED
        : ClusterPodFilterStatus.UNSCHEDULED,
    ),
    value: i.isScheduled
      ? ClusterPodFilterStatus.SCHEDULED
      : ClusterPodFilterStatus.UNSCHEDULED,
  }))
}
