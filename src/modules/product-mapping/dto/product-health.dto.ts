import { ArgsType, Field, Int } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import { IsInt, IsNotEmpty, Min } from 'class-validator'
import { Time } from '@utils'

const currentMtd = Time.getCurrentMtd()

@ArgsType()
export class ProductHealthDto {
  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  perspectiveType?: PerspectiveType

  @Field(() => Date, { defaultValue: currentMtd.from })
  @IsNotEmpty()
  fromDate: Date

  @Field(() => Date, { defaultValue: currentMtd.to })
  @IsNotEmpty()
  toDate: Date

  @Field(() => Int, { defaultValue: 5 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  numberOfNodes: number
}
