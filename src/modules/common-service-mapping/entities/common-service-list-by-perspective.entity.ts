import { Field, ObjectType, Float, Int } from '@nestjs/graphql'
import { AddCommonServiceType } from '@common/enums/add-common-service.enum'

@ObjectType()
export class CommonServicesListByPerspective {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: true })
  name: string

  @Field(() => Int, { nullable: true })
  noOfAsset: number

  @Field(() => Float, { nullable: true })
  totalCost: number

  @Field(() => Float, { nullable: true })
  totalAssetsCost: number

  @Field(() => Float, { nullable: true })
  costOfCompute: number

  @Field(() => Float, { nullable: true })
  costOfStorage: number

  @Field(() => Float, { nullable: true })
  costOfNetwork: number

  @Field(() => Float, { nullable: true })
  costOfPaas: number

  @Field(() => Float, { nullable: true })
  costOfRest: number

  @Field(() => Float, { nullable: true })
  percentage?: number

  @Field(() => AddCommonServiceType, { nullable: true })
  type?: AddCommonServiceType

  @Field(() => Float, { nullable: true })
  percentValue?: number
}
