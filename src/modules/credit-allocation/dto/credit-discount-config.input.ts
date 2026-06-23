import { Field, InputType, Int } from '@nestjs/graphql'
import { IsDate, IsPositive } from 'class-validator'
import { CreditDiscountConfigType } from '../../../common/enums/credit-discount-config-type.enum'
import { PerspectiveDiscountConfigInput } from './perspective-discount-config.input'

@InputType()
export class CreditDiscountConfigDto {
  @Field(() => Int, { nullable: false })
  @IsPositive()
  creditId: number

  @Field(() => Date, { nullable: false })
  @IsDate()
  date: Date

  @Field(() => CreditDiscountConfigType, { nullable: false })
  configType: CreditDiscountConfigType

  @Field(() => [PerspectiveDiscountConfigInput], { nullable: true })
  perspectiveDiscountConfigs?: PerspectiveDiscountConfigInput[]
}
