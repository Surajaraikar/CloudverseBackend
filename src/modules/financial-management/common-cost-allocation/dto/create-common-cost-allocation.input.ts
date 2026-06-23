import { InputType, Field, Int, registerEnumType } from '@nestjs/graphql'

export enum CostAllocationType {
  COST_SHARE = 'COST_SHARE',
  CUSTOM = 'CUSTOM',
}

export enum CostAllocationUnit {
  PERCENT = 'PERCENT',
}

registerEnumType(CostAllocationType, {
  name: 'CostAllocationType',
})

@InputType()
class PerspectiveDetailInput {
  @Field(() => Int, {})
  id: number

  @Field(() => Number, {})
  value: number

  @Field(() => String, {
    description: 'Unit of the value. Example: "USD", "PERCENT"',
  })
  unit: string

  @Field(() => String, {
    description: 'Type of the value. Example: "BY_VALUE", "COST_SHARE"',
  })
  type: string
}

@InputType()
export class CreateCommonCostAllocationInput {
  @Field(() => Number)
  commonServiceId: number

  @Field(() => CostAllocationType, {
    description:
      'Type of Common Cost Allocation. Ex: "By Cost Share", "Custom"',
  })
  type: CostAllocationType

  @Field(() => [PerspectiveDetailInput], {
    description: 'When type is "Custom", this field is required.',
    nullable: true,
  })
  perspectiveDetailInput?: PerspectiveDetailInput[]

  // Month selection
  @Field(() => Date, {
    description: 'Month selection',
  })
  date: Date
}
