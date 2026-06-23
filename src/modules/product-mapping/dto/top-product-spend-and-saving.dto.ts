import { Min, Max, IsNotEmpty } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import { Time } from '@utils'

const currentMtd = Time.getCurrentMtd()

@ArgsType()
export class TopProductSpendAndSavingDto {
  @Field(() => Int, { defaultValue: 5 })
  @Min(1)
  @Max(10)
  numberOfNodes: number

  @Field(() => PerspectiveType, {
    defaultValue: PerspectiveType.PRODUCT,
  })
  perspectiveType: PerspectiveType

  @Field(() => Date, { defaultValue: currentMtd.from })
  @IsNotEmpty()
  fromDate: Date

  @Field(() => Date, { defaultValue: currentMtd.to })
  @IsNotEmpty()
  toDate: Date
}
