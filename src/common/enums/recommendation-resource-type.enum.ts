import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { registerEnumType } from '@nestjs/graphql'

export enum RecommendationResourceTypeEnum {
  CONTAINER_K8S_CLUSTER = ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
}

registerEnumType(RecommendationResourceTypeEnum, {
  name: 'RecommendationResourceTypeEnum',
})
