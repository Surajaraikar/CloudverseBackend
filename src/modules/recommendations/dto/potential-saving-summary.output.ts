import { Field, Float, ObjectType } from '@nestjs/graphql'
import { Recommendation } from '@generated/prisma-nestjs-graphql/recommendation/recommendation.model'

@ObjectType()
export class PotentitalSavingCategory {
  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => Float, { nullable: true })
  monthly?: number

  @Field(() => Float, { nullable: true })
  annual?: number

  @Field(() => [Recommendation], { nullable: true })
  data?: Recommendation[]
}

@ObjectType()
export class PotentitalSavingSummary {
  @Field(() => Float, { nullable: true })
  monthlySpend?: number

  @Field(() => [PotentitalSavingCategory], { nullable: true })
  categories?: PotentitalSavingCategory[]
}
