import { Field, Int, Float, ObjectType } from '@nestjs/graphql'

interface BaseAssetProps {
  name: string
  drilldownId: number | null
}

export interface AssetResult extends BaseAssetProps {
  cost: number
  asset: number
}

export type AssetMap<T> = {
  [key: string]: T & BaseAssetProps
}

@ObjectType()
export class AssetStatsOutput {
  @Field(() => Int, { nullable: false })
  asset: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => [String], { nullable: true })
  types?: string[]

  @Field(() => Int, { nullable: true })
  drilldownId?: number

  @Field(() => Float, { nullable: true })
  cost: number
}
