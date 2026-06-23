import { Field, Int, ObjectType } from '@nestjs/graphql'
import { CommonServicesPerspectiveCardEntity } from './common-services-perspective-card.entity'

@ObjectType()
export class CommonServiceMappingEntity {
  @Field(() => [CommonServicesPerspectiveCardEntity], {
    nullable: true,
    description: 'Common services perspective card',
  })
  commonServicesPerspectiveCard?: CommonServicesPerspectiveCardEntity[]

  @Field(() => Int, {
    nullable: true,
    description: 'Number of common services pools created',
  })
  numberOfCommonServicesPoolsCreated?: number
}
