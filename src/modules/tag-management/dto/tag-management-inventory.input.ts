import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator'
import { TagManagementInventoryView } from '../entities/tag-management.entity'

@ArgsType()
export class TagManagementInventoryInput {
  @Field(() => TagManagementInventoryView, {
    nullable: true,
    defaultValue: TagManagementInventoryView.FULL,
  })
  @IsOptional()
  @IsEnum(TagManagementInventoryView)
  view?: TagManagementInventoryView

  @Field(() => Int, { nullable: true, defaultValue: 200 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(2000)
  limit?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string
}
