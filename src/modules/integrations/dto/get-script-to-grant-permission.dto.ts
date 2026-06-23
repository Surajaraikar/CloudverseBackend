import { InputType, Field } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'
import { IsOptional, IsEnum } from 'class-validator'
import { PermissionType } from 'src/common/enums/permission-type.enum'

@InputType()
export class GetScriptToGrantPermissionDto {
  @IsEnum(CloudProvider)
  @Field(() => String, { nullable: true })
  provider?: keyof typeof CloudProvider

  @IsOptional()
  @Field(() => String, { nullable: true })
  organizationId?: string

  @IsOptional()
  @Field(() => String, { nullable: true })
  clientId?: string

  @IsOptional()
  @Field(() => [String], { nullable: true })
  projectIds?: string[]

  @IsOptional()
  @Field(() => PermissionType, { nullable: true })
  permissionType?: PermissionType = PermissionType.BASIC
}