import { Field, Int, InputType, Float } from '@nestjs/graphql'
import { PerspectiveDiscountConfigType } from '../../../common/enums/perspective-discount-config-type.enum'
import { PerspectiveDiscountConfigUnit } from '../../../common/enums/perspective-discount-config-unit.enum'

@InputType()
export class PerspectiveDiscountConfigInput {
  @Field(() => Int, { nullable: false })
  perspectiveId: number

  @Field(() => Float, { nullable: true })
  amount?: number

  @Field(() => Float, { nullable: true })
  amountInUsd?: number

  @Field(() => PerspectiveDiscountConfigUnit, { nullable: true })
  unit?: PerspectiveDiscountConfigUnit

  @Field(() => PerspectiveDiscountConfigType, { nullable: true })
  type?: PerspectiveDiscountConfigType

  @Field(() => Boolean, { nullable: true })
  isDeleted?: boolean
}
