import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ArgsType, Field, Float, InputType, Int } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'

@InputType()
class ResourceDataInput {
  @Field(() => [ResourceDataSharing], { nullable: true })
  @IsOptional()
  added?: ResourceDataSharing[]

  @Field(() => [ResourceDataSharing], { nullable: true })
  @IsOptional()
  removed?: ResourceDataSharing[]

  @Field(() => [ResourceDataSharing], { nullable: true })
  @IsOptional()
  adjusted?: ResourceDataSharing[]

  @Field(() => [ScopeFilterDto], { nullable: true })
  @IsOptional()
  rules?: ScopeFilterDto[]
}

@ArgsType()
export class CommonServicesByPerspectiveArgs {
  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  @IsOptional()
  perspectiveType?: PerspectiveType

  @Field(() => Int, { nullable: true })
  @IsOptional()
  perspectiveId?: number

  @Field(() => Boolean, {
    nullable: true,
    defaultValue: false,
    description:
      'If the value is true, then it will return only Common Services belong to perspective, otherwise it will return all Common Services',
  })
  @IsBoolean()
  @IsOptional()
  onlySelected?: boolean

  @Field(() => ResourceDataInput, { nullable: true })
  @ValidateNested()
  @IsOptional()
  resourceData?: ResourceDataInput
}

@InputType()
export class ResourceDataSharing {
  @IsInt()
  @Field(() => Int, { nullable: true })
  id?: number

  @Max(100)
  @Min(0)
  @IsNumber()
  @Field(() => Float, { nullable: true })
  percentage?: number
}
