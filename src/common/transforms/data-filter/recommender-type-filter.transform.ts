import { ResourceType } from '@prisma/client'
import { ResourceTypeEnum } from '../../enums/resource-types.enum'
import { DataFilterType } from '../../types/data-filter'
import _ from 'lodash'

export const RecommendationTypeEnumMapping = {
  [ResourceTypeEnum.IDLE_VM_RECOMMENDER]: 'IDLE_VM',
  [ResourceTypeEnum.IDLE_PD_RECOMMENDER]: 'IDLE_PD',
  [ResourceTypeEnum.IDLE_IMAGE_RECOMMENDER]: 'IDLE_IMAGE',
  [ResourceTypeEnum.IDLE_IP_ADDRESS_RECOMMENDER]: 'IDLE_IP_ADDRESS',
  [ResourceTypeEnum.RIGHTSIZING_RECOMMENDER]: 'RIGHTSIZING',
}

export default function ResourceTypeDataFilterTransform(
  data: Partial<ResourceType>[],
): DataFilterType[] {
  return data
    .filter((i) =>
      _.includes(Object.keys(RecommendationTypeEnumMapping), i.name),
    )
    .map((i) => ({
      label: i.label,
      value: RecommendationTypeEnumMapping[i.name],
    }))
}
