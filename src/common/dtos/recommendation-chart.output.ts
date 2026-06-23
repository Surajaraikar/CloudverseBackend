import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class RecommendationChart {
  @Field(() => String)
  type: string

  @Field(() => Number, { nullable: true })
  value: number

  @Field(() => [RecommendationChartExternalElement])
  additional: RecommendationChartExternalElement[]

  @Field(() => String)
  unit: string

  @Field(() => String)
  dateString: string
}

@ObjectType()
export class RecommendationChartExternalElement {
  @Field(() => String)
  label: string

  @Field(() => Number, { nullable: true })
  value: number

  @Field(() => String)
  unit: string
}
