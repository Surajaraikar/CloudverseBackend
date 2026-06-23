import { Field, InputType, registerEnumType } from '@nestjs/graphql'
import { Order } from '../../../common/graphql/order/order'

export enum RecommendationOrderField {
  id = 'id',
  createdAt = 'createdAt',
  updatedAt = 'updatedAt',
  description = 'description',
  confidence = 'confidence',
  provider = 'provider',
  priority = 'priority',
  state = 'state',
  region = 'regionId',
  potentialSaving = 'potentialSaving',
  assetName = 'assetName',
  accountName = 'accountName',
}

registerEnumType(RecommendationOrderField, {
  name: 'RecommendationOrderField',
  description: 'Properties by which recommendation connections can be ordered.',
})

@InputType()
export class RecommendationOrder extends Order {
  @Field(() => RecommendationOrderField)
  field: RecommendationOrderField
}
